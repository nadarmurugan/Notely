import axios from "axios";

const API_URL = `http://${window.location.hostname}:5000/api/notes`;

const notesApi = axios.create({
  baseURL: API_URL,
});

export const getNotes = () => notesApi.get("/");
export const getArchived = () => notesApi.get("/archived");
export const searchNotes = (q) => notesApi.get(`/search?q=${encodeURIComponent(q)}`);

export const createNote = (data) => notesApi.post("/", data);
export const updateNote = (id, data) => notesApi.put(`/${id}`, data);
export const deleteNote = (id) => notesApi.delete(`/${id}`);

export const pinNote = (id, pinned) => notesApi.patch(`/${id}/pin`, { pinned });
export const archiveNote = (id) => notesApi.patch(`/${id}/archive`);

// FIXED LINE BELOW
export const unarchiveNote = (id) => notesApi.patch(`/${id}/unarchive`);