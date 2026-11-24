import { Card, Table, Progress } from 'antd';

const statusMap: any = {
  ok: { bg: '#63ba6963', text: '#326136', label: 'Норма' },
  warn: { bg: '#e4d08f49', text: '#cf7713', label: 'Внимание' },
  error: { bg: '#e48f8f49', text: '#9c000d', label: 'Авария' }
};

export function BranchTable({ data }: { data: any[] }) {
  const columns = [
    { title: 'Филиал', dataIndex: 'name' },
    { title: 'ПП на связи', dataIndex: 'pp' },
    { title: 'Камеры', dataIndex: 'cams' },
    { title: 'Серверы', dataIndex: 'servers' },
    { title: 'RTT', dataIndex: 'rtt' },

    { 
      title: 'Индекс состояния', 
      dataIndex: 'index',
      render: (val: number) => <Progress percent={val} size="small" strokeColor="#66bea4" />
    },
    { 
      title: 'Статус', 
      dataIndex: 'status',
      render: (status: string) => {
        const s = statusMap[status];
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: s.bg,
            color: s.text,
            padding: '2px 8px', 
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '500',
            marginLeft: '16px'
          }}>
            {s.label}
          </div>
        );
      }
    },
  ];

  return (
    <Card 
      title={<span style={{ fontSize: '18px', fontWeight: '500' }}>ИТ-состояние по филиалам</span>} 
      style={{ borderRadius: '12px', textAlign: 'left', height: '100%' }}

      bodyStyle={{ padding: '0 16px 16px 16px' }} 
    >
      <Table 
        dataSource={data} 
        columns={columns} 
        pagination={false} 
        size="small" 
        components={{
          header: {
            cell: (props: any) => (
              <th
                {...props}
                style={{
                  ...props.style,
                  backgroundColor: '#f7f9fa67', 
                  color: '#5c6b7f', 
                  fontWeight: '600',
                  borderRadius: '8px', 
                  padding: '12px 16px', // Отступы внутри шапки
                  borderBottom: 'none', 
                }}
              />
            ),
          },
        }}
      />
    </Card>
  );
}