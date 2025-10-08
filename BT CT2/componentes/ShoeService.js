
const API_URL = 'https://68e668de21dd31f22cc582c0.mockapi.io/users';


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const shoeService = {

  getAllShoes: async () => {
    await delay(400);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      return {
        data: data,
        status: response.ok ? 200 : response.status
      };
    } catch (error) {
      console.error('Lỗi getAllShoes:', error);
      return {
        data: null,
        status: 500
      };
    }
  },


  createShoe: async (shoeData) => {
    await delay(400);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...shoeData,
          createdAt: new Date().toISOString()
        })
      });
      const data = await response.json();
      return {
        data: data,
        status: response.ok ? 201 : response.status
      };
    } catch (error) {
      console.error('Lỗi createShoe:', error);
      return {
        data: null,
        status: 500
      };
    }
  },


  updateShoe: async (id, shoeData) => {
    await delay(400);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shoeData)
      });
      const data = await response.json();
      return {
        data: data,
        status: response.ok ? 200 : response.status
      };
    } catch (error) {
      console.error('Lỗi updateShoe:', error);
      return {
        data: null,
        status: 500
      };
    }
  },


  deleteShoe: async (id) => {
    await delay(300);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      return {
        data: { message: 'Xóa thành công' },
        status: response.ok ? 200 : response.status
      };
    } catch (error) {
      console.error('Lỗi deleteShoe:', error);
      return {
        data: null,
        status: 500
      };
    }
  }
};
