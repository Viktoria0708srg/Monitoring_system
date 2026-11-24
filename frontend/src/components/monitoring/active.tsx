import { Card, List, Typography } from 'antd';
import { Link } from 'react-router-dom';
const { Text } = Typography;

interface ActiveIncidentsProps {
  incidents: any[];
  title: string;
  totalText: string;
}

export function ActiveIncidents({ incidents, title, totalText }: ActiveIncidentsProps) {
  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

          
            <span style={{ fontSize: '18px', fontWeight: '500' }}>{title}</span>

            {/* Плашка с точкой */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#e48f8f49', 
              color: '#9c000d',           
              padding: '2px 10px', 
              borderRadius: '12px',
              fontSize: '12px', 
              fontWeight: '500'
            }}>
              <div style={{ 
                width: '6px', 
                height: '6px', 
                borderRadius: '50%', 
                backgroundColor: '#9c000d', 
                marginRight: '6px'          
              }}></div>
              {totalText}
            </div>

          </div>
        
      }
      style={{ borderRadius: '12px', textAlign: 'left', height: '100%' }}
      bodyStyle={{ padding: '0 16px 16px 16px' }} 
    >
      <List
        dataSource={incidents}
        renderItem={(item) => {
          // Контент одного инцидента
          const content = (
            <div style={{ 
              padding: '8px 14px', 
              backgroundColor: '#f7f9fa67', 
              borderRadius: '10px', 
              marginBottom: '10px', 
              border: '1px solid #edf2f7' 
            }}>
              <div style={{ display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: '4px' }}>
                  
                {/* Название с точкой */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '8px', 
                    height: '8px', 
                    borderRadius: '50%', 
                    backgroundColor: item.type === 'error' ? '#CE6767' : '#f8b268' 
                  }}></div>
                  <Text strong style={{ fontSize: '15px' }}>{item.title}</Text>
                </div>

                <Text type="secondary" style={{ fontSize: '14px' }}>{item.time}</Text>
              </div>
              
              {/* Описание без полосы слева */}
              <div style={{ fontSize: '14px', color: '#5c6b7f' }}>
                {item.desc}
                <br />
                <Text type="secondary" style={{ fontSize: '12px' }}>{item.details}</Text>
              </div>
            </div>
          );

          if (item.link) {
            return (
              <Link to={item.link} style={{ display: 'block', color: 'inherit' }}>
                {content}
              </Link>
            );
          }

          return content;
        }}
      />
    </Card>
  );
}