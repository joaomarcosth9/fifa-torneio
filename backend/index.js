import express from 'express'
import pg from 'pg'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const app = express()
app.use(cors())
app.use(express.json())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})

app.get('/', (req, res) => {
  res.send('API running')
})

app.get('/matches', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM matches')
  res.json(rows)
})

app.post('/matches/:id', async (req, res) => {
  const { home_score, away_score } = req.body

  await pool.query(
    `UPDATE matches
     SET home_score=$1, away_score=$2, played=true
     WHERE id=$3`,
    [home_score, away_score, req.params.id]
  )

  res.sendStatus(200)
})

app.listen(3000, () => console.log('Server running on port 3000'))
