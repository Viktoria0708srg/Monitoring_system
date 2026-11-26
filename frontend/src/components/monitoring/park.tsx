import { Card, Typography } from 'antd';
import { Pie } from '@ant-design/plots';
const { Text } = Typography;

export function EquipmentPark({ data, total, title }: { 
  data: { name: string; value: number }[]; 
  total: number; 
  title: string; 
}) {
  const colors = ['#e256afb9', '#e2cf56bb', '#56e289a9', '#56afe2b6', '#8956e2c4'];

  return (
    <Card 
      title={
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '18px', fontWeight: '500' }}>{title}</div>
        </div>
      }
      style={{ borderRadius: '12px', textAlign: 'left', height: '100%' }}
      styles={{ body: { padding: '16px', height: 'calc(100% - 56px)' } }} 
    >
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        height: '100%', 
        width: '100%' 
      }}>
        
        <div style={{ width: '50%', position: 'relative' }}>
          <Pie 
            data={data} 
            angleField="value" 
            colorField="name"
            radius={0.8} 
            innerRadius={0.5} 
            scale={{
              color: {
                domain: ['Камеры', 'Серверы', 'Коммутаторы', 'ИБП', 'Прочее'],
                range: colors,
              }
            }}
            legend={false} 
            label={false} 
            tooltip={false} 
            height={350} 
          />

      {/* Цифра в центре */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{total.toLocaleString('ru-RU')}</div>
            <div style={{ fontSize: '12px', color: '#8c9baa' }}>устройств</div>
          </div>
        </div>

        {/* Легенда */}
        <div style={{ 
          width: '50%', 
          paddingLeft: '20px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px', 
          fontSize: '14px' 
        }}>
          {data.map((item, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              maxWidth: '220px' 
            }}>
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: colors[index % colors.length], 
                marginRight: '8px', 
                fontSize: '20px',
                lineHeight: 1 }}>●</span>
                {item.name}
              </span>
              <b>{item.value.toLocaleString('ru-RU')}</b>
            </div>
          ))}
        </div>

      </div>
    </Card>
  );
}