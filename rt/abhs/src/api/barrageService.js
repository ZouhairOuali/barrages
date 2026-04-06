import api from './axios';

export const barrageService = {
  // GET /barrages?search=&etat=
  getAll: (params = {}) =>
    api.get('/barrages', { params }).then(r => r.data),

  // GET /barrages/{id}
  getOne: id =>
    api.get(`/barrages/${id}`).then(r => r.data.data),

  // POST /barrages
  create: data =>
    api.post('/barrages', data).then(r => r.data),

  // PUT /barrages/{id}
  update: (id, data) =>
    api.put(`/barrages/${id}`, data).then(r => r.data),

  // DELETE /barrages/{id}
  remove: id =>
    api.delete(`/barrages/${id}`).then(r => r.data),

  // GET /stats  (KPIs + hist_bassin)
  getStats: () =>
    api.get('/stats').then(r => r.data),
};
