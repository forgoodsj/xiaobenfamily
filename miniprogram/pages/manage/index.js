const api = require('../../utils/api');

const emptyForm = {
  id: '',
  name: '',
  imageUrl: '',
  videoUrl: '',
  bodyPart: '',
  equipment: '',
  notes: ''
};

Page({
  data: {
    exercises: [],
    form: { ...emptyForm },
    editing: false,
    saving: false,
    uploadingImage: false,
    uploadingVideo: false
  },

  onShow() {
    this.loadExercises();
  },

  async loadExercises() {
    try {
      const data = await api.getExercises();
      this.setData({ exercises: data.exercises || [] });
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    }
  },

  updateField(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({
      [`form.${field}`]: event.detail.value
    });
  },

  async chooseImage() {
    try {
      const result = await this.chooseMedia(['image']);
      const filePath = result.tempFiles[0].tempFilePath;
      this.setData({ uploadingImage: true });
      const uploaded = await api.uploadExerciseImage(filePath);
      this.setData({ 'form.imageUrl': uploaded.url });
      wx.showToast({ title: '图片已上传', icon: 'success' });
    } catch (error) {
      if (error.message) wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      this.setData({ uploadingImage: false });
    }
  },

  async chooseVideo() {
    try {
      const result = await this.chooseMedia(['video']);
      const filePath = result.tempFiles[0].tempFilePath;
      this.setData({ uploadingVideo: true });
      const uploaded = await api.uploadExerciseVideo(filePath);
      this.setData({ 'form.videoUrl': uploaded.url });
      wx.showToast({ title: '视频已上传', icon: 'success' });
    } catch (error) {
      if (error.message) wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      this.setData({ uploadingVideo: false });
    }
  },

  chooseMedia(mediaType) {
    return new Promise((resolve, reject) => {
      wx.chooseMedia({
        count: 1,
        mediaType,
        sourceType: ['album', 'camera'],
        maxDuration: 60,
        success: resolve,
        fail(error) {
          if (error.errMsg && error.errMsg.includes('cancel')) {
            reject(new Error(''));
            return;
          }
          reject(new Error(error.errMsg || '选择文件失败'));
        }
      });
    });
  },

  clearMedia(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({ [`form.${field}`]: '' });
  },

  editExercise(event) {
    const exercise = event.currentTarget.dataset.exercise;
    this.setData({
      editing: true,
      form: {
        id: exercise.id,
        name: exercise.name,
        imageUrl: exercise.imageUrl || '',
        videoUrl: exercise.videoUrl || '',
        bodyPart: exercise.bodyPart,
        equipment: exercise.equipment || '',
        notes: exercise.notes || ''
      }
    });
  },

  resetForm() {
    this.setData({
      editing: false,
      form: { ...emptyForm }
    });
  },

  async saveExercise() {
    const { form, editing } = this.data;
    if (!form.name.trim() || !form.bodyPart.trim()) {
      wx.showToast({ title: '请填写名称和部位', icon: 'none' });
      return;
    }

    this.setData({ saving: true });
    try {
      const payload = {
        name: form.name,
        imageUrl: form.imageUrl,
        videoUrl: form.videoUrl,
        bodyPart: form.bodyPart,
        equipment: form.equipment,
        notes: form.notes
      };
      if (editing) {
        await api.updateExercise(form.id, payload);
      } else {
        await api.createExercise(payload);
      }
      this.resetForm();
      await this.loadExercises();
      wx.showToast({ title: '已保存', icon: 'success' });
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      this.setData({ saving: false });
    }
  },

  deleteExercise(event) {
    const exercise = event.currentTarget.dataset.exercise;
    wx.showModal({
      title: '删除动作',
      content: `确认删除「${exercise.name}」吗？`,
      success: async result => {
        if (!result.confirm) return;
        try {
          await api.deleteExercise(exercise.id);
          await this.loadExercises();
          wx.showToast({ title: '已删除', icon: 'success' });
        } catch (error) {
          wx.showToast({ title: error.message, icon: 'none' });
        }
      }
    });
  }
});
