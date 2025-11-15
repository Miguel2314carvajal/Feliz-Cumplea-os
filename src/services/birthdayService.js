import api from './api.js';

export const birthdayService = {
  // Obtener o crear regalo
  getBirthday: async () => {
    try {
      const response = await api.get('/birthday');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo regalo:', error);
      throw error;
    }
  },

  // Actualizar nombre
  updateName: async (name) => {
    try {
      const response = await api.put('/birthday/name', { name });
      return response.data;
    } catch (error) {
      console.error('Error actualizando nombre:', error);
      throw error;
    }
  },

  // Subir imágenes
  uploadImages: async (files) => {
    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('images', file);
      });

      const response = await api.post('/birthday/images', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error subiendo imágenes:', error);
      throw error;
    }
  },

  // Obtener imágenes
  getImages: async () => {
    try {
      const response = await api.get('/birthday/images');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo imágenes:', error);
      throw error;
    }
  },

  // Eliminar imagen
  deleteImage: async (imageId) => {
    try {
      const response = await api.delete(`/birthday/images/${imageId}`);
      return response.data;
    } catch (error) {
      console.error('Error eliminando imagen:', error);
      throw error;
    }
  },

  // Actualizar video
  updateVideo: async (url, videoId) => {
    try {
      const response = await api.put('/birthday/video', { url, videoId });
      return response.data;
    } catch (error) {
      console.error('Error actualizando video:', error);
      throw error;
    }
  },

  // Actualizar carta
  updateLetter: async (content) => {
    try {
      const response = await api.put('/birthday/letter', { content });
      return response.data;
    } catch (error) {
      console.error('Error actualizando carta:', error);
      throw error;
    }
  },
};

