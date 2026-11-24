import { Card, Typography } from 'antd';
import { Column } from '@ant-design/plots';
const { Text } = Typography;

interface IncidentsChartProps {
  data: any[];
  title: string;
}

export function IncidentsChart({ data, title }: IncidentsChartProps) {
  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
          <div style={{ fontSize: '18px', fontWeight: '500' }}>{title}</div>
          
          {/* СВОЯ ЛЕГЕНДА, КАК НА ГРАФИКЕ ДОСТУПНОСТИ */}
          <div style={{ display: 'flex', gap: '16px', fontSize: '14px', fontWeight: 'normal', color: '#5c6b7f' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#CE6767' }}></span> 
              Авария
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#DB9F5D' }}></span> 
              Предупреждение
            </span>
          </div>
        </div>
      }
      style={{ borderRadius: '12px', textAlign: 'left', height: '100%' }}
      bodyStyle={{ padding: '16px' }}
    >
      <Column 
        data={data}
        xField="date"
        yField="count"
        seriesField="type"
        colorField="type" 
        scale={{
          color: {
            domain: ['Авария', 'Предупреждение'],
            range: ['#CE6767', '#DB9F5D'],
          }
        }}
        isStack={true}
        legend={false} 
        height={330} 
        tooltip={false}
        xAxis={{ label: { style: { fontSize: 11, fill: '#8c9baa' } } }}
        yAxis={{ label: { style: { fontSize: 11, fill: '#8c9baa' } } }}
      />
    </Card>
  );
}