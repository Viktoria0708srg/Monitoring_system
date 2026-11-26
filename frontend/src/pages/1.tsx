import { Flex, Card } from 'antd'; 
import { AvailabilityChart } from '../components/monitoring/chart'; 
import { ActiveIncidents } from '../components/monitoring/active';
import { BranchTable } from '../components/monitoring/branches'; 
import { DataCenterStats } from '../components/monitoring/kzod';
import { KpiCard } from '../components/monitoring/KpiCard';
import { ProblemPoints } from '../components/monitoring/problemPoints'; 
import { IncidentsChart } from '../components/monitoring/14days'
import { EquipmentPark } from '../components/monitoring/park';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { useState, useEffect } from 'react';
import { fetchStats, fetchChartData, fetchIncidents, fetchBranches, fetchProblemPoints, fetch14Days, fetchPark } from '../api';

export function OverviewPage() {
  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [incidents, setIncidents] = useState<any[]>([]); 
  const [branches, setBranches] = useState<any[]>([]);
  const [problemPoints, setProblemPoints] = useState<any[]>([]);
  const [incidentsChart, setIncidentsChart] = useState<any[]>([]);
  const [park, setPark] = useState<any>(null); 

  useEffect(() => {
    //  кпи
    fetchStats()
      .then(data => setStats(data))
      .catch(err => console.error("Ошибка:", err));
      
  //  данные для графика
    fetchChartData()
      .then(data => setChartData(data))
      .catch(err => console.error("Ошибка графика:", err));

    fetchIncidents()
      .then(data => setIncidents(data))
      .catch(err => console.error("Ошибка инцидентов:", err));
  }, []);

    // данные для филиалов
    fetchBranches()
      .then(data => setBranches(data))
      .catch(err => console.error("Ошибка филиалов:", err));

    fetchProblemPoints()
      .then(data => setProblemPoints(data))
      .catch(err => console.error("Ошибка проблемных пунктов:", err));

    
    fetch14Days()
      .then(data => setIncidentsChart(data))
      .catch(err => console.error("Ошибка графика 14 дней:", err));

    fetchPark()
      .then(data => setPark(data)) 
      .catch(err => console.error("Ошибка парка:", err));


  if (!stats) return <div style={{ padding: '24px' }}>Загрузка данных...</div>;


  return (
    <div style={{ padding: '24px',  minHeight: '100vh' }}>

      
      {/* ЗАГОЛОВОК С КНОПКОЙ  */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', textAlign: 'left' }}>
        <div>
          <h1 style={{ 
            margin: 0, 
            fontSize: '28px', 
            fontWeight: 'bold', 
            color: '#ffffffd8' 
          }}>
            Мониторинг ИТ-инфраструктуры
          </h1>

          <div style={{ 
            marginTop: '8px', 
            fontSize: '14px', 
            color: '#b9b9b9' 
          }}>
            Данные поступают с пунктов пропуска в Центральный аппарат по защищённым каналам ViPNet
          </div>
        </div>
  
        <Link to="/model">
          <Button type="primary" style={{ borderRadius: '8px' }}>
            Модель данных
          </Button>
        </Link>
      </div>

  {/* -----------------------*/}
      <Flex gap="middle" wrap="nowrap" style={{ marginBottom: '24px' }}>
        
        <div style={{ flex: 1 }}>
          <KpiCard 
            title="Пункты пропуска на связи" 
            mainValue={stats.checkpoints.online} 
            subValue={`из ${stats.checkpoints.total}`} 
            percent={stats.checkpoints.percent} 
            errorText={stats.checkpoints.errorText} 
          />
        </div>

        <div style={{ flex: 1 }}>
          <KpiCard 
            title="Видеокамеры" 
            mainValue={stats.cameras.online} 
            subValue={`из ${stats.cameras.total}`} 
            percent={stats.cameras.percent} 
            errorText={stats.cameras.errorText} 
          />
        </div>

        <div style={{ flex: 1 }}>
          <KpiCard 
            title="Серверы на ПП" 
            mainValue={stats.servers.norm} 
            subValue={`в норме из ${stats.servers.total}`} 
            percent={stats.servers.percent} 
            errorText={stats.servers.errorText} 
          />
        </div>

        <div style={{ flex: 1 }}>
          <KpiCard 
            title="КЦОД — доступность" 
            mainValue={`${stats.kcod.availability}%`} 
            subValue={`за ${stats.kcod.days} дней`} 
            percent={stats.kcod.availability} 
            goodText={stats.kcod.statusText} 
            errorText={stats.kcod.statusText}
          />
        </div>

        <div style={{ flex: 1 }}>
          <KpiCard 
            title="Каналы ViPNet" 
            mainValue={stats.vipnet.active} 
            subValue="туннелей активно" 
            percent={stats.vipnet.percent} 
            errorText={stats.vipnet.errorText} 
          />
        </div>
      </Flex>
{/*-----------------------------*/}

      <Flex gap="middle" wrap="nowrap" style={{ marginBottom: '24px' }}>
        <div style={{ flex: 2}}>
          <AvailabilityChart 
            title="Доступность инфраструктуры за 24 часа"
            data={chartData} 
            headerRight={
              <div style={{ display: 'flex', gap: '16px', fontSize: '14px', fontWeight: 'normal', color: '#5c6b7f' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#1890ff' }}></span> Камеры
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#63BA69' }}></span> Серверы
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#CE6767 ' }}></span> ViPNet
                </span>
              </div>
            }
          />
        </div>

        <div style={{ flex: 1 }}>
          <ActiveIncidents 
            title="Активные инциденты"
            totalText="9 открытых"
            incidents={incidents} />
        </div>
      </Flex>

  {/*------------------------------*/}
      <Flex gap="middle" wrap="nowrap" style={{ marginBottom: '24px' }}>
        <div style={{ flex: 2, minWidth: 0 }}>
          <BranchTable data={branches} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <DataCenterStats 
            clusterLoad={62} 
            clusterNodes="12 из 18 узлов"
            storageLoad={78} 
            storageSize="312 ТБ из 400 ТБ"
            temperature="27,4" 
            tempStatus="warn"
            availability="34 / 34" 
            ups="42 мин · заряд 100 %" 
            humidity="44 %"/>
        </div>

      </Flex>

{/*-----------------------------------*/}
      <Flex gap="middle" wrap="nowrap" style={{ height: '410px' }} >
        <div style={{ flex: 2 }}>
          <ProblemPoints data={problemPoints} />
        </div>

        <div style={{ flex: 3}}>
          <IncidentsChart 
            title="Инциденты за 14 дней"
            data={incidentsChart} />
        </div>

         <div style={{ flex: 3 }}>
          <EquipmentPark 
            title="Парк оборудования"
            total={park?.total || 0}   
            data={park?.data || []}  />
          </div>
      </Flex>

    </div>
  );
}