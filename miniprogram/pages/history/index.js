const api = require('../../utils/api');

function formatTime(value) {
  if (!value) return '';
  const date = new Date(value);
  const pad = item => String(item).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

Page({
  data: {
    records: []
  },

  onShow() {
    this.loadRecords();
  },

  async loadRecords() {
    try {
      const data = await api.getWorkoutRecords();
      const records = (data.workoutRecords || []).map(record => ({
        ...record,
        displayTime: formatTime(record.completedAt)
      }));
      this.setData({ records });
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    }
  }
});

