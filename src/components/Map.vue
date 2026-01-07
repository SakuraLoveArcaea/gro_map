<template>
    <div class="main-container">
        <div class="sidebar" :class="{ open: isSidebarOpen }">
            <div class="sidebar-header">
                <h3>停車場列表</h3>
            </div>
            <div class="sort-container">
                <button @click="sortByDistance">依距離排序</button>
                <button @click="sortByAvailability">依車位排序</button>
            </div>
            <ul>
                <li v-for="lot in sortedParkingLots" :key="lot.description.code" @click="goToParkingLot(lot)">
                    {{ lot.description.zoneName }}
                    <span v-if="lot.distance !== undefined"> - {{ lot.distance.toFixed(2) }} km</span>
                    <span v-else> - {{ lot.remaining }} 個車位</span>
                </li>
            </ul>
        </div>

        <div ref="map" class="map"></div>

        <input
            v-if="isSwipeMode"
            id="swipe"
            type="range"
            min="0"
            max="100"
            v-model="swipeValue"
            @input="handleSwipeInput"
        />

        <div class="controls-panel">
            <h4>功能控制</h4>

            <div class="control-item">
                <button @click="toggleSwipeMode" :class="{ active: isSwipeMode }">
                    {{ isSwipeMode ? '關閉衛星圖捲簾' : '開啟衛星圖捲簾' }}
                </button>
            </div>

            <hr />

            <div class="export-section">
                <label>紙張: </label>
                <select v-model="selectedFormat">
                    <option value="a4">A4</option>
                    <option value="a3">A3</option>
                </select>
                <label>DPI: </label>
                <select v-model="selectedResolution">
                    <option value="72">72</option>
                    <option value="150">150</option>
                </select>
                <button @click="exportPdf" :disabled="isExporting" class="sm-btn">
                    {{ isExporting ? '...' : '下載 PDF' }}
                </button>
            </div>
        </div>

        <button class="sidebar-toggle" @click="toggleSidebar">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <div ref="popup" class="ol-popup">
            <a href="#" ref="popupCloser" class="ol-popup-closer"></a>
            <div ref="popupContent"></div>
        </div>

        <div class="button-container">
            <button @click="locateFengChia">Locate Feng Chia</button>
            <button @click="locateUser">Locate Me</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ'; // 引入 XYZ Source 用於衛星圖
import { fromLonLat, toLonLat } from 'ol/proj';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { Vector as VectorLayer } from 'ol/layer';
import { Vector as VectorSource } from 'ol/source';
import { Style, Circle as CircleStyle, Fill, Icon, Stroke } from 'ol/style';
import { parkingLots, type ParkingLot } from '../data/parkingLots';
import Overlay from 'ol/Overlay';
import type { FeatureLike } from 'ol/Feature';
import GPX from 'ol/format/GPX';
import { DragAndDrop } from 'ol/interaction';
import { jsPDF } from 'jspdf';
import { getRenderPixel } from 'ol/render'; // 用於計算正確的裁切像素

// === DOM & State Refs ===
const map = ref<HTMLElement | null>(null);
const popup = ref<HTMLElement | null>(null);
const popupCloser = ref<HTMLElement | null>(null);
const popupContent = ref<HTMLElement | null>(null);
const sortedParkingLots = ref<(ParkingLot & { distance?: number })[]>([]);
const isSidebarOpen = ref(false);

// === Swipe (捲簾) State ===
const isSwipeMode = ref(false);
const swipeValue = ref(50);
let satelliteLayer: TileLayer<XYZ> | null = null;
let osmLayer: TileLayer<OSM> | null = null;

// === PDF Export State ===
const selectedFormat = ref('a4');
const selectedResolution = ref('150');
const isExporting = ref(false);
const dims: Record<string, number[]> = { a3: [420, 297], a4: [297, 210] };

// === Map-related State ===
let mapInstance: Map | null = null;
let userLocationFeature: Feature | null = null;
let selectedFeature: FeatureLike | undefined | null = null;

// === Functions ===
const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value;
};

// ... (距離計算與排序函式保持不變) ...
const haversineDistance = (coords1: number[], coords2: number[]): number => {
    const toRad = (x: number) => (x * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(coords2[1] - coords1[1]);
    const dLon = toRad(coords2[0] - coords1[0]);
    const lat1 = toRad(coords1[1]);
    const lat2 = toRad(coords2[1]);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

const sortByDistance = () => {
    let baseCoords: number[];
    if (userLocationFeature) {
        const userCoords = (userLocationFeature.getGeometry() as Point).getCoordinates();
        baseCoords = toLonLat(userCoords);
    } else {
        baseCoords = [120.6462, 24.1792];
        alert('無法獲取您的位置，將以逢甲大學為中心進行距離排序。');
    }
    sortedParkingLots.value = [...parkingLots]
        .map(lot => ({ ...lot, distance: haversineDistance(baseCoords, [lot.lon, lot.lat]) }))
        .sort((a, b) => a.distance! - b.distance!);
};

const sortByAvailability = () => {
    sortedParkingLots.value = [...parkingLots]
        .map(lot => ({ ...lot, distance: undefined }))
        .sort((a, b) => b.remaining - a.remaining);
};

const goToParkingLot = (lot: ParkingLot) => {
    if (mapInstance) {
        const coords = fromLonLat([lot.lon, lot.lat]);
        mapInstance.getView().animate({ center: coords, zoom: 18, duration: 1000 });
    }
    if (window.innerWidth <= 768) isSidebarOpen.value = false;
};

// === Swipe Logic ===

// Prerender: 裁切圖層
const onPrerender = (event: any) => {
    const ctx = event.context;
    const mapSize = mapInstance!.getSize();
    if (!mapSize) return;

    // 計算裁切寬度 (根據滑桿百分比)
    const width = mapSize[0] * (swipeValue.value / 100);

    // 計算在 Canvas 上的實際像素座標 (處理 High DPI 螢幕)
    const tl = getRenderPixel(event, [width, 0]);
    const tr = getRenderPixel(event, [mapSize[0], 0]);
    const bl = getRenderPixel(event, [width, mapSize[1]]);
    const br = getRenderPixel(event, [mapSize[0], mapSize[1]]);

    ctx.save();
    ctx.beginPath();
    // 定義裁切區域：這裡是顯示右半邊 (衛星圖)，裁掉左半邊
    // 如果要左邊顯示衛星，則改為 rect(0, 0, width, height)
    // 這裡實作：左邊 OSM，右邊 衛星
    ctx.moveTo(tl[0], tl[1]);
    ctx.lineTo(tr[0], tr[1]);
    ctx.lineTo(br[0], br[1]);
    ctx.lineTo(bl[0], bl[1]);
    ctx.closePath();
    ctx.clip();
};

// Postrender: 恢復 Context
const onPostrender = (event: any) => {
    const ctx = event.context;
    ctx.restore();
};

const handleSwipeInput = () => {
    mapInstance?.render(); // 強制重繪以觸發 clip 更新
};

const toggleSwipeMode = () => {
    isSwipeMode.value = !isSwipeMode.value;

    if (isSwipeMode.value) {
        // 開啟模式：監聽 render 事件
        satelliteLayer?.setVisible(true);
        satelliteLayer?.on('prerender', onPrerender);
        satelliteLayer?.on('postrender', onPostrender);
    } else {
        // 關閉模式：移除監聽並隱藏衛星圖
        satelliteLayer?.un('prerender', onPrerender);
        satelliteLayer?.un('postrender', onPostrender);
        satelliteLayer?.setVisible(false);
    }
    mapInstance?.render();
};


// === PDF Export ===
const exportPdf = () => {
    if (!mapInstance) return;
    isExporting.value = true;
    document.body.style.cursor = 'progress';

    const format = selectedFormat.value;
    const resolution = parseInt(selectedResolution.value);
    const dim = dims[format];
    const width = Math.round((dim[0] * resolution) / 25.4);
    const height = Math.round((dim[1] * resolution) / 25.4);
    const size = mapInstance.getSize();
    const viewResolution = mapInstance.getView().getResolution();

    mapInstance.once('rendercomplete', function () {
        const mapCanvas = document.createElement('canvas');
        mapCanvas.width = width;
        mapCanvas.height = height;
        const mapContext = mapCanvas.getContext('2d');

        if (!mapContext) { isExporting.value = false; return; }

        Array.prototype.forEach.call(
            document.querySelectorAll('.ol-layer canvas'),
            function (canvas: HTMLCanvasElement) {
                if (canvas.width > 0) {
                    const opacity = (canvas.parentNode as HTMLElement).style.opacity;
                    mapContext.globalAlpha = opacity === '' ? 1 : Number(opacity);
                    const transform = canvas.style.transform;
                    const matrix = transform.match(/^matrix\(([^\(]*)\)$/)?.[1].split(',').map(Number);
                    if (matrix) mapContext.setTransform(matrix[0], matrix[1], matrix[2], matrix[3], matrix[4], matrix[5]);
                    mapContext.drawImage(canvas, 0, 0);
                }
            }
        );
        mapContext.setTransform(1, 0, 0, 1, 0, 0);
        const pdf = new jsPDF('landscape', undefined, format);
        pdf.addImage(mapCanvas.toDataURL('image/jpeg'), 'JPEG', 0, 0, dim[0], dim[1]);
        pdf.save('map.pdf');

        mapInstance!.setSize(size);
        mapInstance!.getView().setResolution(viewResolution);
        isExporting.value = false;
        document.body.style.cursor = 'auto';
    });

    const printSize = [width, height];
    mapInstance.setSize(printSize);
    const scaling = Math.min(width / size![0], height / size![1]);
    mapInstance.getView().setResolution(viewResolution! / scaling);
};

// ... (定位功能保持不變) ...
const locateFengChia = () => {
    mapInstance?.getView().animate({ center: fromLonLat([120.6462, 24.1792]), zoom: 16, duration: 1000 });
};

const locateUser = () => {
    if (!navigator.geolocation) return alert('瀏覽器不支援');
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const coords = fromLonLat([pos.coords.longitude, pos.coords.latitude]);
            mapInstance?.getView().animate({ center: coords, zoom: 16, duration: 1000 });
            if (!userLocationFeature) {
                userLocationFeature = new Feature(new Point(coords));
                userLocationFeature.setStyle(new Style({ image: new Icon({ src: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png', scale: 1 }) }));
                (mapInstance!.getLayers().getArray()[2] as VectorLayer<any>).getSource().addFeature(userLocationFeature);
            } else {
                (userLocationFeature.getGeometry() as Point)?.setCoordinates(coords);
            }
        },
        () => alert('無法取得位置'),
        { enableHighAccuracy: true }
    );
};

const getColorByRemaining = (rem: number) => {
    if (rem <= 10) return 'rgba(255, 0, 0, 0.6)';
    if (rem <= 30) return 'rgba(255, 165, 0, 0.6)';
    if (rem <= 60) return 'rgba(255, 255, 0, 0.6)';
    return 'rgba(0, 128, 0, 0.6)';
};

// === Lifecycle ===

onMounted(() => {
    sortByAvailability();

    // 1. 底圖 (OSM)
    osmLayer = new TileLayer({ source: new OSM() });

    // 2. 衛星圖 (Esri World Imagery) - 設為上層，預設隱藏
    satelliteLayer = new TileLayer({
        source: new XYZ({
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            maxZoom: 19,
            attributions: 'Tiles © Esri'
        }),
        visible: false // 預設不顯示，開啟捲簾模式才顯示
    });

    // 3. 停車場向量圖層
    const features = parkingLots.map((lot) => {
        const f = new Feature(new Point(fromLonLat([lot.lon, lot.lat])));
        f.set('remaining', lot.remaining);
        f.set('description', lot.description);
        return f;
    });
    const vectorLayer = new VectorLayer({
        source: new VectorSource({ features }),
        style: (f) => new Style({
            image: new CircleStyle({ radius: 10, fill: new Fill({ color: getColorByRemaining(f.get('remaining')) }) })
        }),
    });

    const overlay = new Overlay({ element: popup.value!, autoPan: { animation: { duration: 250 } } });

    mapInstance = new Map({
        target: map.value!,
        // Layer 順序: OSM (底) -> Satellite (中) -> Vector (頂)
        layers: [osmLayer, satelliteLayer, vectorLayer],
        view: new View({ center: fromLonLat([120.6462, 24.1792]), zoom: 16 }),
        overlays: [overlay],
    });

    // GPX Drag & Drop
    const dnd = new DragAndDrop({ formatConstructors: [GPX as any] });
    dnd.on('addfeatures', (e) => {
        const vSource = new VectorSource({ features: e.features });
        mapInstance?.addLayer(new VectorLayer({ source: vSource, style: new Style({ stroke: new Stroke({ color: '#F00', width: 3 }) }) }));
        mapInstance?.getView().fit(vSource.getExtent(), { padding: [50,50,50,50], duration: 1000 });
    });
    mapInstance.addInteraction(dnd);

    // Popup logic
    const displayPopup = (feature: FeatureLike) => {
        selectedFeature = feature;
        const desc = feature.get('description');
        popupContent.value!.innerHTML = `<b>${desc.zoneName}</b><br/>剩餘: ${feature.get('remaining')}<br/><button id="btn-detail">詳細</button>`;
        overlay.setPosition((feature.getGeometry() as Point).getCoordinates());
    };

    mapInstance.on('click', (evt) => {
        const f = mapInstance?.forEachFeatureAtPixel(evt.pixel, i => i);
        if (f && f.get('description')) displayPopup(f);
        else { overlay.setPosition(undefined); popupCloser.value?.blur(); }
    });

    mapInstance.on('pointermove', (evt) => {
        if (evt.dragging) return;
        const f = mapInstance?.forEachFeatureAtPixel(evt.pixel, i => i);
        map.value!.style.cursor = f ? 'pointer' : '';
    });

    popup.value?.addEventListener('click', (e: any) => {
        if (e.target.id === 'btn-detail' && selectedFeature) {
            const d = selectedFeature.get('description');
            popupContent.value!.innerHTML = `<b>${d.zoneName}</b><br/>區域: ${d.district}<br/>費率: ${d.rate}<br/><button id="btn-back">返回</button>`;
        } else if (e.target.id === 'btn-back' && selectedFeature) {
            displayPopup(selectedFeature);
        }
    });

    popupCloser.value!.onclick = () => { overlay.setPosition(undefined); return false; };
});
</script>

<style scoped>
.main-container {
    display: flex;
    width: 100%;
    height: 100vh;
    position: relative;
}

.sidebar {
    width: 250px;
    background-color: #f4f4f4;
    padding: 10px;
    overflow-y: auto;
    border-right: 1px solid #ddd;
    transition: transform 0.3s ease;
}

.map {
    flex-grow: 1;
    height: 100%;
    position: relative;
}

/* --- Controls Panel (整合控制面板) --- */
.controls-panel {
    position: absolute;
    top: 15px;
    right: 15px;
    z-index: 100;
    background: rgba(255, 255, 255, 0.95);
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    width: 220px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.controls-panel h4 {
    margin: 0;
    text-align: center;
    color: #333;
}

.control-item button {
    width: 100%;
    background-color: #6c757d;
}

.control-item button.active {
    background-color: #007bff; /* Active Blue */
}

.export-section {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 14px;
}

.sm-btn {
    background-color: #28a745;
    margin-top: 5px;
}

/* --- Swipe Range Input --- */
#swipe {
    position: absolute;
    top: 50%;
    left: 50%; /* Center horizontally initially, but logic relies on width */
    left: 250px; /* Offset by sidebar roughly if needed, or use absolute full width */
    left: 0;
    right: 0;
    width: 100%; /* Full width of map container */
    z-index: 50; /* Below controls, above map */
    transform: translateY(-50%);
    /* Customizing the range input is tricky, keeping it simple */
    -webkit-appearance: none;
    background: transparent;
    pointer-events: none; /* Let clicks pass through, only handle thumb */
    margin: 0;
}

/* Chrome/Safari Thumb */
#swipe::-webkit-slider-thumb {
    -webkit-appearance: none;
    pointer-events: auto; /* Re-enable events for the handle */
    height: 100vh; /* Make the handle span full height */
    width: 4px;
    background: rgba(0, 60, 136, 0.8);
    cursor: col-resize;
    box-shadow: 0 0 5px rgba(0,0,0,0.5);
    margin-top: 0; /* Necessary for some browsers */
}

/* Firefox Thumb */
#swipe::-moz-range-thumb {
    pointer-events: auto;
    height: 100vh;
    width: 4px;
    background: rgba(0, 60, 136, 0.8);
    cursor: col-resize;
    border: none;
    box-shadow: 0 0 5px rgba(0,0,0,0.5);
}

/* Track (Invisible) */
#swipe::-webkit-slider-runnable-track {
    width: 100%;
    height: 100%;
    background: transparent;
}


/* --- Other UI --- */
.sidebar-toggle {
    display: none;
    position: absolute;
    top: 15px;
    left: 15px;
    z-index: 1001;
    background: rgba(0, 60, 136, 0.8);
    border: none;
    padding: 10px;
    border-radius: 5px;
}
.sidebar-toggle span { display: block; width: 22px; height: 2px; margin: 4px 0; background: white; }

.ol-popup {
    position: absolute; background: white; padding: 15px; border-radius: 10px; border: 1px solid #ccc;
    bottom: 12px; left: -50px; min-width: 180px;
}
.ol-popup:after, .ol-popup:before {
    top: 100%; border: solid transparent; content: ' '; height: 0; width: 0; position: absolute; pointer-events: none;
}
.ol-popup:after { border-top-color: white; border-width: 10px; left: 48px; margin-left: -10px; }
.ol-popup:before { border-top-color: #ccc; border-width: 11px; left: 48px; margin-left: -11px; }
.ol-popup-closer { text-decoration: none; position: absolute; top: 2px; right: 8px; }
.ol-popup-closer:after { content: '✖'; }

.button-container {
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 10; display: flex; gap: 10px;
}

button {
    padding: 10px 20px; font-size: 16px; color: white; border: none; border-radius: 5px; cursor: pointer;
    background-color: rgba(0, 60, 136, 0.8); transition: 0.3s;
}
button:hover { background-color: rgba(0, 60, 136, 1); }
button:disabled { background-color: #999; cursor: not-allowed; }

@media (max-width: 768px) {
    .sidebar { position: absolute; height: 100%; z-index: 1000; transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .sidebar-toggle { display: block; }
    .controls-panel { top: 60px; right: 10px; width: 180px; }
}
</style>