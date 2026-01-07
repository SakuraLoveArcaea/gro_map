export interface Description {
    zoneName: string;
    district: string;
    abbreviation: string;
    code: string;
    roadSection: string;
    chargingDay: string;
    chargingTime: string;
    rate: string;
    remarks: string;
}

export interface ParkingLot {
  lat: number;
  lon: number;
  remaining: number;
  description: Description
}


export const parkingLots: ParkingLot[] = [
    {
        "lat": 24.139425,
        "lon": 120.686083,
        "remaining": 42,
        "description": {
            "zoneName": "舊建國市場周邊道路暨人行道 機車收費區",
            "district": "東",
            "abbreviation": "舊建國-機",
            "code": "0898992",
            "roadSection": "建國路人行道(建國路240巷~八德街) 八德街人行道(武德街 建國路) 建成路(樂業二路、進德路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~18:00",
            "rate": "10元/時, 每日每次最高30元",
            "remarks": ""
        }
    },
    {
        "lat": 24.129697,
        "lon": 120.685312,
        "remaining": 18,
        "description": {
            "zoneName": "建國市場周邊道路暨人行道 機車收費區",
            "district": "東",
            "abbreviation": "新建國機",
            "code": "0898921",
            "roadSection": "進德路(建成路 樂業路) 進德路人行道(建成路~樂業路) 樂業二路北侧人行道(進德路 樂業南路) 復興路(振興路-台中路)",
            "chargingDay": "每日",
            "chargingTime": "07:00~15:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.136310,
        "lon": 120.686323,
        "remaining": 3,
        "description": {
            "zoneName": "臺中火車站東站周邊道路 機車收費區",
            "district": "東",
            "abbreviation": "臺中東站-機",
            "code": "0898540",
            "roadSection": "大勇街(和平街~復興路) 和平街(大智路-大勇街)",
            "chargingDay": "每日",
            "chargingTime": "08:00~18:00",
            "rate": "10元/時, 每日每次最高30元",
            "remarks": ""
        }
    },
    {
        "lat": 24.150974,
        "lon": 120.663885,
        "remaining": 22,
        "description": {
            "zoneName": "草悟道周邊道路 機車收費區",
            "district": "西",
            "abbreviation": "草悟道-機",
            "code": "6498991",
            "roadSection": "公益路(英才路-美村路) 英才路(臺灣大道、公益路) 英才路470巷(英才路~館前路) 臺灣大道2段311巷(臺灣大道、公益路) 臺灣大道2段311巷1弄(英才路、臺灣大道2段311 巷) 公益路155巷(公益路 公正路) 中興街(公益路 公正路) 館前路(英才路470巷、公益路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~20:00",
            "rate": "10元/時, 每日每次最高30元",
            "remarks": ""
        }
    },
    {
        "lat": 24.122035,
        "lon": 120.653350,
        "remaining": 45,
        "description": {
            "zoneName": "五權火車站周邊道路暨人行道 機車收費區",
            "district": "南, 西",
            "abbreviation": "五權-機",
            "code": "0998445",
            "roadSection": "建國南路(三民路-美村路) 建國北路(三民路 美村路) 文林公園周邊人行道機車停車區 建國北路(東興路、大慶街)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00~18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.116516,
        "lon": 120.654207,
        "remaining": 11,
        "description": {
            "zoneName": "大慶站周邊道路暨人行 道 中山醫 機車收費區",
            "district": "南",
            "abbreviation": "中山大慶-機",
            "code": "0998430",
            "roadSection": "建國南路(東興路、大慶火車站前) 文心南路(建國北路、大忠南街) 大慶停車場前人行道(建國北路) 大慶街(復興北路、建國南路)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00-18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.141764,
        "lon": 120.675420,
        "remaining": 30,
        "description": {
            "zoneName": "中國醫藥大學周邊道路暨人行道 機車收費區",
            "district": "北",
            "abbreviation": "中醫-機",
            "code": "0598420",
            "roadSection": "育德路(學士路-中清路) 英才路(學士路-中清路) 柳川東路(學士路 五義街) 柳川西路(學士路-五義街) 五常街(柳川西路 英才路) 美德街人行道(崇德路~學士路) 學士路(五權路~柳川東路) 中賓停車場(臨五義街、錦新街、五順街、育才 北路)人行道機車停車區",
            "chargingDay": "每日",
            "chargingTime": "08:00~18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.153281,
        "lon": 120.678982,
        "remaining": 2,
        "description": {
            "zoneName": "東欣-停164停車場周邊人行道 機車收費區",
            "district": "北",
            "abbreviation": "停164-機",
            "code": "0598880",
            "roadSection": "東欣-停164停車場周邊人行道",
            "chargingDay": "每日",
            "chargingTime": "08:00-18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.148222,
        "lon": 120.679752,
        "remaining": 15,
        "description": {
            "zoneName": "一中中友商圈周邊道路暨人行道 機車收費區",
            "district": "北",
            "abbreviation": "一中中友-機",
            "code": "0598441",
            "roadSection": "雙十路(錦南街-精武路) 尊賢街(育才街、太平路) 一中街(錦新街-精武路) 三民路(五權路、精武路) 三民路人行道(錦平街~太平路) 五權路(三民路-學士路) 中華路(五權路-太平路) 中華路人行道(五權路~太平路) 錦南街(雙十路三民路) 錦新街(雙十路三民路) 育才北路(雙十路 五權路) 錦平街(三民路、中華路) 育才街(雙十路 三民路) 育才南街(雙十路一中街) 太平路(雙十路 中華路) 精武路(雙十路三民路) 精武路人行道(雙十路~三民路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.138151,
        "lon": 120.683632,
        "remaining": 33,
        "description": {
            "zoneName": "臺中火車站前主要 機車收費區",
            "district": "中",
            "abbreviation": "站前 機主",
            "code": "0498540",
            "roadSection": "綠川西街(光復路-民權路) 綠川東街(建國路-民權路) 民族路(建國路-綠川西街) 中山路(建國路-綠川西街) 成功路(建國路-綠川西街) 火車站前人行道公共設施帶 (建國路近中山路兩側)",
            "chargingDay": "每日",
            "chargingTime": "08:00~18:00",
            "rate": "10元/時, 每日每次最高30元",
            "remarks": ""
        }
    },
    {
        "lat": 24.138620,
        "lon": 120.682246,
        "remaining": 28,
        "description": {
            "zoneName": "臺中火車站前次要 機車收費區",
            "district": "中, 西",
            "abbreviation": "站前-機次",
            "code": "0498541",
            "roadSection": "自由路(雙十路-公園路) 自由路(公園路-民權路) 繼光街人行道(公園路 光復路) 民權路(綠川西街~自由路) 民族路(綠川西街 自由路) 中山路(綠川西街~自由路) 臺灣大道(綠川西街~自由路) 成功路(綠川西街~自由路) 光復路(綠川西街、自由路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.116506,
        "lon": 120.654137,
        "remaining": 5,
        "description": {
            "zoneName": "文心路、文心南路路邊機車收費 區",
            "district": "北屯, 西, 南屯",
            "abbreviation": "文心路邊機",
            "code": "5498446",
            "roadSection": "文心路(北屯路、南屯路) 文心南路(南屯路~三民西路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.169223,
        "lon": 120.635979,
        "remaining": 49,
        "description": {
            "zoneName": "朝馬轉運站周邊道路 機車收費區",
            "district": "西屯",
            "abbreviation": "朝轉機",
            "code": "6498310",
            "roadSection": "市政北六路(惠來路~朝富路) 朝富路(臺灣大道、市政北六路) 朝富一街(臺灣大道、朝馬三街) 朝富二街(臺灣大道 朝馬三街) 朝馬三街(朝富路~朝貴路) 朝馬路(朝富路、黎明路) 臺灣大道人行道(惠中路 惠來路) 市政北七路(惠中路、河南路) 惠安平面停車場臨惠來路、市政北六路、市政北 七路人行道機車停車區",
            "chargingDay": "每日",
            "chargingTime": "08:00~20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.159431,
        "lon": 120.642026,
        "remaining": 20,
        "description": {
            "zoneName": "臺中市議會周邊道路 機車收費區",
            "district": "西屯",
            "abbreviation": "議會一機",
            "code": "6498240",
            "roadSection": "政街(市政北一路-市政路) 惠文路(市政北一路、市政路) 市政北一路( 文路 惠中路)",
            "chargingDay": "每日",
            "chargingTime": "08:00~20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.178827,
        "lon": 120.645095,
        "remaining": 7,
        "description": {
            "zoneName": "逢甲商圈周邊道路 機車收費區",
            "district": "西屯",
            "abbreviation": "逢甲 機",
            "code": "6498250",
            "roadSection": "逢甲路(文華路-西屯路) 福星路(河南路-福星北路) 至善路(逢甲路-西屯路)",
            "chargingDay": "每日",
            "chargingTime": "12:00~20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.156519,
        "lon": 120.699220,
        "remaining": 38,
        "description": {
            "zoneName": "太原火車站周邊道路 機車收費區",
            "district": "北屯",
            "abbreviation": "太原機",
            "code": "5498410",
            "roadSection": "南京東路(北屯路240巷、天祥街) 東光路(東光路892巷、天祥街) 東光路人行道(東光路892巷-天祥街) 太原路人行道(旱溪西路、東光路)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00-18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.156605,
        "lon": 120.698444,
        "remaining": 19,
        "description": {
            "zoneName": "松竹火車站周邊道路 機車收費區",
            "district": "北屯",
            "abbreviation": "松竹-機",
            "code": "5498861",
            "roadSection": "南京東路(北屯路-北屯路426之8巷)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00-18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.148839,
        "lon": 120.649849,
        "remaining": 41,
        "description": {
            "zoneName": "公益商圈周邊道路暨人行道機車 收費區",
            "district": "南屯",
            "abbreviation": "公益機",
            "code": "9498413",
            "roadSection": "公益路(東興路-文心路) 公益路人行道(東興路、文心路) 大墩十一街(大墩路、文心路) 大墩十二街(大墩路、文心路) 大英街(公益路、大墩十一街) 大墩路(公益路、大墩十一街) 大聖街(公益路-大墩十二街) 大進街(公益路、大墩十一街)",
            "chargingDay": "每日",
            "chargingTime": "08:00-20:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.134515,
        "lon": 120.608870,
        "remaining": 23,
        "description": {
            "zoneName": "嶺東科技大學周邊道路暨春安停 車場周邊人行道機車收費區",
            "district": "南屯",
            "abbreviation": "嶺東機",
            "code": "9498885",
            "roadSection": "建功路(嶺東南路-春安二街) 春安路(春安路29號旁 建功路) 春安二街(嶺東南路 建功路) 春安三街(嶺東南路-春安二街) 嶺東南路(忠勇路19巷 建功路) 春安停車場周邊人行道機車停車區",
            "chargingDay": "每日",
            "chargingTime": "09:00~17:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.255502,
        "lon": 120.724454,
        "remaining": 9,
        "description": {
            "zoneName": "豐原火車站周邊機車收費區",
            "district": "豐原",
            "abbreviation": "豐原-機",
            "code": "9198912",
            "roadSection": "豐原區社會住宅預定地臨時停車場人行道機車收費區 明仁街(豐勢路-東仁街)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00~18:00",
            "rate": "每日每次20元",
            "remarks": "本收費區尚包含豐原區 社會住宅預定地臨時停 車場機車格"
        }
    },
    {
        "lat": 24.110595,
        "lon": 120.611643,
        "remaining": 36,
        "description": {
            "zoneName": "烏日高鐵周邊道路暨人行道 機車收費區",
            "district": "烏日",
            "abbreviation": "高鐵-機",
            "code": "1498140",
            "roadSection": "高鐵一路(站區二路 高鐵路) 高鐵東路旁站區一路高架橋下空間(新高鐵段64地號) 站區一路人行道(高鐵東路站區一路)機車停車區 高鐵東一路(高鐵東路-高鐵六路)",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00~18:00",
            "rate": "每日每次20元",
            "remarks": ""
        }
    },
    {
        "lat": 24.164572,
        "lon": 120.636317,
        "remaining": 1,
        "description": {
            "zoneName": "路邊機車計時收費區 (西屯區市政北二路282號前)",
            "district": "西屯",
            "abbreviation": "市北二計時機",
            "code": "9857301",
            "roadSection": "",
            "chargingDay": "每日",
            "chargingTime": "08:00-20:00",
            "rate": "10元/時 停車30分鐘內離場 不收費",
            "remarks": ""
        }
    },
    {
        "lat": 24.123125,
        "lon": 120.660272,
        "remaining": 48,
        "description": {
            "zoneName": "路邊機車計時收費區 (南區忠明南路758號對面-綠園道側)",
            "district": "南",
            "abbreviation": "忠南計時機1",
            "code": "9886801",
            "roadSection": "",
            "chargingDay": "週一至週六",
            "chargingTime": "08:00~18:00",
            "rate": "10元/時 停車30分鐘內離場 不收費",
            "remarks": ""
        }
    },
    {
        "lat": 24.142082,
        "lon": 120.679180,
        "remaining": 29,
        "description": {
            "zoneName": "路邊機車計時收費區 (中區三民路2段91號前)",
            "district": "中",
            "abbreviation": "三民計時機1",
            "code": "9834701",
            "roadSection": "",
            "chargingDay": "每日",
            "chargingTime": "08:00-18:00",
            "rate": "10元/時 停車30分鐘內離場 不收費",
            "remarks": ""
        }
    }
]

