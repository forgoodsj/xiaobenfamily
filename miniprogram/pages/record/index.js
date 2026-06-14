const api = require('../../utils/api');

Page({
  data: {
    exerciseId: '',
    exerciseName: '',
    form: {
      sets: '',
      reps: '',
      weight: '',
      durationMinutes: '',
      feeling: '正常',
      notes: ''
    },
    saving: false
  },

  onLoad(query) {
    this.setData({
      exerciseId: decodeURIComponent(query.exerciseId || ''),
      exerciseName: decodeURIComponent(query.exerciseName || '')
    });
  },

  updateField(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({
      [`form.${field}`]: event.detail.value
    });
  },

  setFeeling(event) {
    this.setData({ 'form.feeling': event.currentTarget.dataset.value });
  },

  async saveRecord() {
    const { exerciseId, exerciseName, form } = this.data;
    if (!form.sets && !form.reps && !form.durationMinutes) {
      wx.showToast({ title: '至少填一项训练数据', icon: 'none' });
      return;
    }

    this.setData({ saving: true });
    try {
      await api.createWorkoutRecord({
        exerciseId,
        exerciseName,
        sets: form.sets,
        reps: form.reps,
        weight: form.weight,
        durationMinutes: form.durationMinutes,
        feeling: form.feeling,
        notes: form.notes
      });
      wx.showToast({ title: '记录完成', icon: 'success' });
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' });
      }, 500);
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      this.setData({ saving: false });
    }
  }
});
