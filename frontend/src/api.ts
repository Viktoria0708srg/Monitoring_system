import axios from 'axios';

export const fetchCameras = async () => {
  const response = await axios.get('/api/cameras');
  
  return response.data.map((cam: any) => ({
    key: String(cam.id),
    id: `KAM-0${cam.id}`,
    name: cam.name,
    status: cam.isOnline ? 'Онлайн' : 'Офлайн',
    res: '1920×1080 · 25 к/с', 
    bitrate: `${cam.bitrate_mbps} Мбит/с`,
    record: cam.isOnline ? 'ведётся' : 'нет',
    archive: '27 сут', 
    time: '12:41:07', 
  }));
};

export const fetchStats = async () => {
  const response = await axios.get('/api/stats');
  return response.data;
};

export const fetchChartData = async () => {
  const response = await axios.get('/api/chart-data');
  return response.data;
};

export const fetchIncidents = async () => {
  const response = await axios.get('/api/incidents');
  return response.data;
};

export const fetchBranches = async () => {
  const response = await axios.get('/api/branches');
  return response.data;
};


export const fetchProblemPoints = async () => {
  const response = await axios.get('/api/problemPoints');
  return response.data;
};

export const fetch14Days = async () => {
  const response = await axios.get('/api/14days');
  return response.data;
};

export const fetchPark = async () => {
  const response = await axios.get('/api/park');
  return response.data;
};