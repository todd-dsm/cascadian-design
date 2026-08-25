import { Table } from 'cascadian-design';

export const Default = () => (
  <Table
    columns={[{ key: 'name', label: 'Process' }, { key: 'dur', label: 'Duration', numeric: true }]}
    rows={[
      { id: 1, name: '6.4.1 Requirements verification', dur: '1.8s' },
      { id: 2, name: '6.4.2 Design verification', dur: '3.2s' },
      { id: 3, name: '6.4.3 Implementation verification', dur: '—' },
    ]}
  />
);
