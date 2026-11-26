import { Card, Table } from 'antd';

// Настраиваем цвета для плашек (как в branches.tsx)
const statusMap: any = {
  'Онлайн': { bg: '#63ba6963', text: '#326136' },
  'Без записи': { bg: '#e4d08f49', text: '#cf7713' },
  'Офлайн': { bg: '#e48f8f49', text: '#9c000d' }
};

export function CamerasTable({ data }: { data: any[] }) {
  const columns = [
    { 
      title: 'Камера', 
      dataIndex: 'id',
      render: (text: string, record: any) => (
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontWeight: 'bold' }}>{text}</div>
          <div style={{ fontSize: '12px', color: '#8c9baa' }}>{record.name}</div>
        </div>
      )
    },
    { 
      title: 'Статус', 
      dataIndex: 'status',
      render: (status: string) => {
        const s = statusMap[status] || statusMap['Онлайн']; // Защита от неизвестного статуса
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: s.bg,
            color: s.text,
            padding: '2px 10px', 
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '500',
          }}>
            {status}
          </div>
        );
      }
    },
    { title: 'Разрешение · FPS', dataIndex: 'res' },
    { title: 'Битрейт', dataIndex: 'bitrate' },
    { title: 'Запись', dataIndex: 'record' },
    { title: 'Глубина архива', dataIndex: 'archive' },
    { title: 'Отклик', dataIndex: 'time' },
  ];

  return (
    <Card 
      title={<span style={{ fontSize: '18px', fontWeight: 'bold' }}>Видеокамеры</span>}
      style={{ borderRadius: '12px', textAlign: 'left', height: '100%' }}
    >
      <Table dataSource={data} columns={columns} pagination={false} size="small" />
    </Card>
  );
}