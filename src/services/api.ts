import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export class ApiService {
  static async createCollection(name: string) {
    try {
      const { data } = await api.post("/create-collection", { name });
      console.log(data);
      return data;
    } catch (err) {
      throw new Error("Failed to create collection");
    }
  }

  static async uploadPdf(pdf: File, collectionName: string) {
    const formData = new FormData();
    formData.append("pdfFile", pdf);
    formData.append("name", collectionName);

    try {
      const { data } = await api.post("/upload-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (err) {
      throw new Error("Failed to upload PDF");
    }
  }

  static async uploadCsv(csv: File, collectionName: string) {
    const formData = new FormData();
    formData.append("csvFile", csv);
    formData.append("name", collectionName);

    try {
      const { data } = await api.post("/upload-csv", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (err) {
      throw new Error("Failed to upload CSV");
    }
  }

  static async uploadText(text: string, collectionName: string) {
    try {
      const { data } = await api.post("/upload-text", {
        text,
        name: collectionName,
      });
      return data;
    } catch (err) {
      throw new Error("Failed to upload text");
    }
  }

  static async uploadWebsite(url: string, collectionName: string) {
    try {
      const { data } = await api.post("/upload-website", {
        url,
        name: collectionName,
      });
      return data;
    } catch (err) {
      throw new Error("Failed to upload website");
    }
  }

  static async getAnswers(userQuery: string, collectionName: string, previousChat: string) {
    try {
      const { data } = await api.post("/getAnswers", {
        userQuery,
        name: collectionName,
        previousChat
      });
      return data;
    } catch (err) {
      throw new Error("Failed to get answers");
    }
  }
}
