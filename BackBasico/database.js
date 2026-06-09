import postgres from 'postgres';
const sql = postgres('postgres://postgres:senaisp@localhost:5432/Constru');
export default sql;