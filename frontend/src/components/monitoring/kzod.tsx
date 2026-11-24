import { Card, Progress, Tag } from 'antd';

export function DataCenterStats({ 
  clusterLoad, clusterNodes, storageLoad, storageSize, temperature, tempStatus, availability, ups, humidity 
}: { 
  clusterLoad: number; 
  clusterNodes: string; 
  storageLoad: number; 
  storageSize: string; 
  temperature: string; 
  tempStatus: 'ok' | 'warn'; 
  availability: string; 
  ups: string; 
  humidity: string;
}) {

  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: '500' }}>КЦОД — центр обработки данных</span>

        </div>
      }
      style={{ borderRadius: '13px', textAlign: 'left', height: '100%' }}
      styles={{ body: { padding: '16px 24px' } }} 
    >
        
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
        <div style={{ textAlign: 'center' }}>
          <Progress 
            type="circle" 
            percent={clusterLoad} 
            size={90} 
            strokeWidth={12}
            strokeColor="#66bea4"
          />
          <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: 500 }}>Нагрузка кластера</div>
          <div style={{ fontSize: '12px', color: '#8c9baa' }}>{clusterNodes}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Progress 
            type="circle" 
            percent={storageLoad} 
            size={90} 
            strokeWidth={12}
            strokeColor="#66bea4" 
          />
          <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: 500 }}>Использование СХД</div>
          <div style={{ fontSize: '12px', color: '#8c9baa' }}>{storageSize}</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', fontSize: '13px' }}>
        {[
          { label: 'Доступность сервисов', value: availability, color: '#63BA69' },
          { label: 'ИБП - автономность', value: ups, color: '#63BA69' },
          { label: 'Температура холодного коридора', value: `${temperature} °C`, color: tempStatus === 'warn' ? '#cf7713' : '#00a17e' },
          { label: 'Влажность', value: humidity, color: '#63BA69' },
        ].map((item, i, arr) => (
          <div key={i} style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            padding: '10px 0', // отступы сверху и снизу внутри строки
            borderBottom: i < arr.length - 1 ? '1px solid rgba(0, 0, 0, 0.06)' : 'none' 
          }}>
            <span>
              <span style={{ color: item.color, marginRight: '8px' }}>●</span>
              {item.label}
            </span>
            <b style={{ color: item.label.includes('Температура') && tempStatus === 'warn' ? '#cf7713' : '#111b2e' }}>
              {item.value}
            </b>
          </div>
        ))}
      </div>
    </Card>
  );
}