const api = require('../../utils/api');

Page({
  data: {
    loading: false,
    exercise: null,
    loadError: ''
  },

  onShow() {
    this.loadRecommendation();
  },

  async loadRecommendation() {
    this.setData({ loading: true, loadError: '' });
    try {
      const data = await api.getRecommendation();
      this.setData({ exercise: data.exercise || null });
    } catch (error) {
      this.setData({ exercise: null, loadError: error.message });
      wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      this.setData({ loading: false });
    }
  },

  goManage() {
    wx.switchTab({ url: '/pages/manage/index' });
  },

  acceptExercise() {
    const { exercise } = this.data;
    if (!exercise) return;
    wx.navigateTo({
      url: `/pages/record/index?exerciseId=${encodeURIComponent(exercise.id)}&exerciseName=${encodeURIComponent(exercise.name)}`
    });
  }
});
