import axios from 'axios';


export const fetchSongs = () =>
axios.get('https://mocki.io/v1/1d3f3f7e-5d8c-4fa7-9c2a-songs');