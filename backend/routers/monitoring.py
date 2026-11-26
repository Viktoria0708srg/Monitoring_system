from fastapi import APIRouter
from schemas.camera import Camera

router = APIRouter(
    prefix="/api",
    tags=["Мониторинг"],
)

@router.get("/cameras", response_model=list[Camera])
def get_cameras():
    return [
        Camera(id=1, name="Камера 1", checkPoint_id=1, isOnline=True, bitrate_mbps=4.5)
    ]

# эдпоинт карточек
@router.get("/stats")
def get_stats():

    cp_total, cp_online = 363, 350
    cam_total, cam_online = 20, 11
    srv_total, srv_norm = 50, 39
    vip_total, vip_active = 12, 10
    kcod_value = 60.9 

    return {
        "checkpoints": {
            "total": cp_total, "online": cp_online,
            "percent": round((cp_online / cp_total) * 100),
            "errorText": f"{cp_total - cp_online} без связи" 
        },
        "cameras": {
            "total": cam_total, "online": cam_online,
            "percent": round((cam_online / cam_total) * 100),
            "errorText": f"{cam_total - cam_online} офлайн"
        },
        "servers": {
            "total": srv_total, "norm": srv_norm,
            "percent": round((srv_norm / srv_total) * 100),
            "errorText": f"{srv_total - srv_norm} предупреждений"
        },
        "kcod": {
            "availability": kcod_value,
            "days": 30,
            "statusText": "норма" if kcod_value > 70 else "авария"
        },
        "vipnet": {
            "active": vip_active, "total": vip_total,
            "percent": round((vip_active / vip_total) * 100),
            "errorText": f"{vip_total - vip_active} нестабильных"
        }
    }

# эдпоинт доступности инфраструктуры

@router.get("/chart-data")
def get_chart_data():
    return[
        { "time": '00:00', "type": 'Камеры', "value": 99.8 }, 
        { "time": '07:00', "type": 'Камеры', "value": 95.5 },
        { "time": '12:00', "type": 'Камеры', "value": 98.5 }, 
        { "time": '20:00', "type": 'Камеры', "value": 99.3 },

        { "time": '00:00', "type": 'Серверы', "value": 93.9 }, 
        { "time": '07:00', "type": 'Серверы', "value": 99.8 }, 
        { "time": '12:00', "type": 'Серверы', "value": 99.9 }, 
        { "time": '20:00', "type": 'Серверы', "value": 98.9 },

        { "time": '00:00', "type": 'ViPNet', "value": 98}, 
        { "time": '07:00', "type": 'ViPNet', "value": 91},
        { "time": '12:00', "type": 'ViPNet', "value": 97}, 
        { "time": '20:00', "type": 'ViPNet', "value": 100},
    ]

#  активные инциденты

@router.get("/incidents")
def get_incidents():
    return [
        { 
            "id": 1, 
            "title": "МАПП Нехотеевка", 
            "desc": "Потеря связи с видеосервером № 2", 
            "time": "12 мин", 
            "type": "error", 
            "details": "8 камер недоступны" 
        },
        { 
            "id": 2, 
            "title": "ЖДПП Валуйки", 
            "desc": "Канал ViPNet не поднялся после перезагрузки", 
            "time": "41 мин", 
            "type": "warning", 
            "details": "нет данных 41 мин" 
        },
        { 
            "id": 3, 
            "title": "ВПП Воронеж (Чертовицкое)", 
            "desc": "Заполнение архива 92 %", 
            "time": "1 ч", 
            "type": "warning", 
            "details": "глубина архива 11 сут",
            "link": "/voronezh" 
        }
    ]

#  филиалы

@router.get("/branches")
def get_branches():

    branches = [
        { "key": "1", "name": "Белгородский", "pp": "17 / 18", "cams": "412 / 431", "servers": "38", "rtt": "28 мс", "index": 22 },
        { "key": "2", "name": "Владивостокский", "pp": "31 / 40", "cams": "688 / 702", "servers": "61", "rtt": "41 мс", "index": 88 },
        { "key": "3", "name": "Крымский", "pp": "9 / 11", "cams": "214 / 240", "servers": "22", "rtt": "63 мс", "index": 54 },
        { "key": "4", "name": "Мурманский", "pp": "14 / 17", "cams": "301 / 305", "servers": "29", "rtt": "33 мс", "index": 91 },
        { "key": "5", "name": "Ростовский", "pp": "19 / 21", "cams": "301 / 305", "servers": "29", "rtt": "30 мс", "index": 61 },
        { "key": "6", "name": "Челябинский", "pp": "34 / 37", "cams": "301 / 305", "servers": "29", "rtt": "30 мс", "index": 90 },
    ]
    #  статус 
    for b in branches:
        if b["index"] <= 50:
            b["status"] = "error"      
        elif b["index"] <= 75:
            b["status"] = "warn"      
        else:
            b["status"] = "ok"        

    return branches

#  проблемные пп

@router.get("/problemPoints")
def get_problemPoints():
    return[
        {"name":'МАПП Нехотеевка', "count": 24},
        {"name": 'ЖДПП Валуйки', "count": 18} ,
        {"name": 'ДАПП Колотиловка', "count": 13},
        {"name": 'МАПП Шебекино', "count": 11},
        {"name": 'ЖДПП Головчино', "count": 8},
        {"name": 'МАПП Ровеньки', "count": 10},
    ]

#  инциденты 14 дней

@router.get("/14days")
def get_14days():
    return [
        { "date": "19", "type": "Предупреждение", "count": 5 }, 
        { "date": "19", "type": "Авария", "count": 2 },
        { "date": "20", "type": "Предупреждение", "count": 6 }, 
        { "date": "20", "type": "Авария", "count": 2 },
        { "date": "21", "type": "Предупреждение", "count": 4 }, 
        { "date": "21", "type": "Авария", "count": 5 },
        { "date": "22", "type": "Предупреждение", "count": 5 }, 
        { "date": "22", "type": "Авария", "count": 3 },
        { "date": "23", "type": "Предупреждение", "count": 8 }, 
        { "date": "23", "type": "Авария", "count": 4 },
        { "date": "24", "type": "Предупреждение", "count": 7 }, 
        { "date": "24", "type": "Авария", "count": 7 },
        { "date": "25", "type": "Предупреждение", "count": 6 }, 
        { "date": "25", "type": "Авария", "count": 5 },
        { "date": "26", "type": "Предупреждение", "count": 3 }, 
        { "date": "26", "type": "Авария", "count": 2 },
        { "date": "27", "type": "Предупреждение", "count": 2 }, 
        { "date": "27", "type": "Авария", "count": 1 },
        { "date": "28", "type": "Предупреждение", "count": 4 }, 
        { "date": "28", "type": "Авария", "count": 4 },
        { "date": "29", "type": "Предупреждение", "count": 7 }, 
        { "date": "29", "type": "Авария", "count": 6 },
        { "date": "30", "type": "Предупреждение", "count": 9 }, 
        { "date": "30", "type": "Авария", "count": 8 },
        { "date": "31", "type": "Предупреждение", "count": 6 }, 
        { "date": "31", "type": "Авария", "count": 4 },
        { "date": "1", "type": "Предупреждение", "count": 4 }, 
        { "date": "1", "type": "Авария", "count": 8 },
    ]
        

    # парк оборудования

@router.get("/park")
def get_park():
    data = [
        { "name": "Камеры", "value": 545 },
        { "name": "Серверы", "value": 202 },
        { "name": "Коммутаторы", "value": 720 },
        { "name": "ИБП", "value": 279 },
        { "name": "Прочее", "value": 132 },
    ]
    total = sum(item["value"] for item in data)
    
    return {
        "total": total,
        "data": data
    }


