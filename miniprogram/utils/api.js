const { apiBaseUrl } = require('../config');

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = `${apiBaseUrl}${path}`;

    wx.request({
      url,
      method: options.method || 'GET',
      data: options.data || undefined,
      header: {
        'Content-Type': 'application/json'
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
          return;
        }

        reject(new Error(res.data && res.data.error ? res.data.error : '请求失败'));
      },
      fail(error) {
        const reason = error.errMsg || '网络连接失败';
        reject(new Error(`${reason}，请确认服务端已启动：${apiBaseUrl}`));
      }
    });
  });
}

function upload(path, filePath, name = 'file') {
  return new Promise((resolve, reject) => {
    const url = `${apiBaseUrl}${path}`;

    wx.uploadFile({
      url,
      filePath,
      name,
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(JSON.parse(res.data));
          } catch {
            reject(new Error('上传返回格式错误'));
          }
          return;
        }

        reject(new Error(res.data || '上传失败'));
      },
      fail(error) {
        const reason = error.errMsg || '上传失败';
        reject(new Error(`${reason}，请确认服务端已启动：${apiBaseUrl}`));
      }
    });
  });
}

module.exports = {
  getExercises() {
    return request('/api/exercises');
  },
  createExercise(data) {
    return request('/api/exercises', { method: 'POST', data });
  },
  uploadExerciseImage(filePath) {
    return upload('/api/uploads/image', filePath);
  },
  uploadExerciseVideo(filePath) {
    return upload('/api/uploads/video', filePath);
  },
  updateExercise(id, data) {
    return request(`/api/exercises/${id}`, { method: 'PUT', data });
  },
  deleteExercise(id) {
    return request(`/api/exercises/${id}`, { method: 'DELETE' });
  },
  getRecommendation() {
    return request('/api/recommendation');
  },
  getWorkoutRecords() {
    return request('/api/workout-records');
  },
  createWorkoutRecord(data) {
    return request('/api/workout-records', { method: 'POST', data });
  }
};
