import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Database, Layers, Info } from 'lucide-react'
import './CapTheoremChart.css'

const C_YELLOW = '#F5E642'
const C_ORANGE = '#FF6B4A'
const C_BLUE = '#59A7FB'

export type CapPair = 'all' | 'CA' | 'CP' | 'AP'

interface TradeoffDetail {
  title: string
  subtitle: string
  guarantee: string
  databases: string[]
  compromise: string
  activeNodes: ('C' | 'A' | 'P')[]
  badgeColor: string
}

const DETAILS: Record<CapPair, TradeoffDetail> = {
  all: {
    title: 'Teorema CAP (Brewer)',
    subtitle: 'Trade-off fundamental en Sistemas Distribuidos',
    guarantee: 'Solo se pueden garantizar 2 de las 3 propiedades simultáneamente.',
    databases: ['SQL (Relacional)', 'MongoDB', 'Cassandra', 'DynamoDB'],
    compromise: 'Es imposible lograr C, A y P al mismo tiempo en presencia de fallos de red.',
    activeNodes: ['C', 'A', 'P'],
    badgeColor: 'rgba(255, 255, 255, 0.4)',
  },
  CA: {
    title: 'Modelo CA · Consistencia + Disponibilidad',
    subtitle: 'Bases de datos Relacionales Tradicionales',
    guarantee: 'Lecturas exactas e ininterrumpidas mientras la red esté intacta.',
    databases: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server'],
    compromise: 'Sin tolerancia a particiones (P). Ante un fallo de red, el sistema no puede operar distribuido.',
    activeNodes: ['C', 'A'],
    badgeColor: C_YELLOW,
  },
  CP: {
    title: 'Modelo CP · Consistencia + Tolerancia a Particiones',
    subtitle: 'Consistencia Estricta en Sistemas Distribuidos',
    guarantee: 'Los datos nunca estarán desincronizados ni corruptos.',
    databases: ['MongoDB', 'HBase', 'Redis', 'Bigtable'],
    compromise: 'Sin disponibilidad total (A). Si ocurre una partición de red, rechaza peticiones hasta resolverla.',
    activeNodes: ['C', 'P'],
    badgeColor: C_BLUE,
  },
  AP: {
    title: 'Modelo AP · Disponibilidad + Tolerancia a Particiones',
    subtitle: 'Alta Disponibilidad y Escala Masiva (NoSQL)',
    guarantee: 'El sistema siempre responde rápidamente incluso ante fallos graves de red.',
    databases: ['Apache Cassandra', 'Amazon DynamoDB', 'CouchDB'],
    compromise: 'Sin consistencia inmediata (C). Adopta consistencia eventual; los nodos se sincronizan gradualmente.',
    activeNodes: ['A', 'P'],
    badgeColor: C_ORANGE,
  },
}

export const CapTheoremChart: React.FC = () => {
  const [selected, setSelected] = useState<CapPair>('all')

  const detail = DETAILS[selected]

  const isNodeActive = (node: 'C' | 'A' | 'P') =>
    selected === 'all' || detail.activeNodes.includes(node)

  const isEdgeActive = (pair: CapPair) => selected === 'all' || selected === pair

  return (
    <div className="cap-container">
      {/* Top Header / Selector Controls */}
      <div className="cap-header">
        <div className="cap-title-badge">
          <Layers size={13} style={{ color: detail.badgeColor }} />
          <span>Teorema CAP · Trade-off Distribuido</span>
        </div>

        <div className="cap-nav">
          <button
            className={`cap-btn ${selected === 'all' ? 'active' : ''}`}
            onClick={() => setSelected('all')}
          >
            Todos
          </button>
          <button
            className={`cap-btn ${selected === 'CA' ? 'active' : ''}`}
            onClick={() => setSelected('CA')}
            style={selected === 'CA' ? { borderBottom: `2px solid ${C_YELLOW}` } : {}}
          >
            CA (SQL)
          </button>
          <button
            className={`cap-btn ${selected === 'CP' ? 'active' : ''}`}
            onClick={() => setSelected('CP')}
            style={selected === 'CP' ? { borderBottom: `2px solid ${C_BLUE}` } : {}}
          >
            CP (Mongo/HBase)
          </button>
          <button
            className={`cap-btn ${selected === 'AP' ? 'active' : ''}`}
            onClick={() => setSelected('AP')}
            style={selected === 'AP' ? { borderBottom: `2px solid ${C_ORANGE}` } : {}}
          >
            AP (Cassandra)
          </button>
        </div>
      </div>

      {/* Center SVG Vector Viewport */}
      <div className="cap-viewport">
        <svg
          className="cap-svg"
          viewBox="0 0 800 320"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Radial Glow Filters */}
            <radialGradient id="glow-c" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C_YELLOW} stopOpacity="0.3" />
              <stop offset="100%" stopColor={C_YELLOW} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glow-a" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C_ORANGE} stopOpacity="0.3" />
              <stop offset="100%" stopColor={C_ORANGE} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glow-p" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C_BLUE} stopOpacity="0.3" />
              <stop offset="100%" stopColor={C_BLUE} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Glowing Outer Rings when active */}
          {isNodeActive('C') && (
            <circle cx={400} cy={50} r={55} fill="url(#glow-c)" />
          )}
          {isNodeActive('A') && (
            <circle cx={180} cy={250} r={55} fill="url(#glow-a)" />
          )}
          {isNodeActive('P') && (
            <circle cx={620} cy={250} r={55} fill="url(#glow-p)" />
          )}

          {/* Connecting Edges */}
          {/* Edge CA: (400,50) -> (180,250) */}
          <line
            x1={400}
            y1={50}
            x2={180}
            y2={250}
            stroke={isEdgeActive('CA') ? C_YELLOW : 'rgba(255,255,255,0.08)'}
            strokeWidth={isEdgeActive('CA') ? 2.5 : 1}
            strokeDasharray={isEdgeActive('CA') ? 'none' : '4 4'}
            opacity={isEdgeActive('CA') ? 0.9 : 0.25}
            className="cap-edge"
            onClick={() => setSelected('CA')}
          />

          {/* Edge CP: (400,50) -> (620,250) */}
          <line
            x1={400}
            y1={50}
            x2={620}
            y2={250}
            stroke={isEdgeActive('CP') ? C_BLUE : 'rgba(255,255,255,0.08)'}
            strokeWidth={isEdgeActive('CP') ? 2.5 : 1}
            strokeDasharray={isEdgeActive('CP') ? 'none' : '4 4'}
            opacity={isEdgeActive('CP') ? 0.9 : 0.25}
            className="cap-edge"
            onClick={() => setSelected('CP')}
          />

          {/* Edge AP: (180,250) -> (620,250) */}
          <line
            x1={180}
            y1={250}
            x2={620}
            y2={250}
            stroke={isEdgeActive('AP') ? C_ORANGE : 'rgba(255,255,255,0.08)'}
            strokeWidth={isEdgeActive('AP') ? 2.5 : 1}
            strokeDasharray={isEdgeActive('AP') ? 'none' : '4 4'}
            opacity={isEdgeActive('AP') ? 0.9 : 0.25}
            className="cap-edge"
            onClick={() => setSelected('AP')}
          />

          {/* Pair Edge Badges */}
          {/* CA Badge */}
          <g
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected('CA')}
            opacity={isEdgeActive('CA') ? 1 : 0.3}
          >
            <rect
              x={255}
              y={130}
              width={75}
              height={26}
              rx={6}
              fill="#0d0e15"
              stroke={isEdgeActive('CA') ? C_YELLOW : 'rgba(255,255,255,0.1)'}
              strokeWidth={1}
            />
            <text
              x={292}
              y={147}
              fill={isEdgeActive('CA') ? C_YELLOW : 'rgba(255,255,255,0.5)'}
              fontSize="10"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              CA · SQL
            </text>
          </g>

          {/* CP Badge */}
          <g
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected('CP')}
            opacity={isEdgeActive('CP') ? 1 : 0.3}
          >
            <rect
              x={470}
              y={130}
              width={85}
              height={26}
              rx={6}
              fill="#0d0e15"
              stroke={isEdgeActive('CP') ? C_BLUE : 'rgba(255,255,255,0.1)'}
              strokeWidth={1}
            />
            <text
              x={512}
              y={147}
              fill={isEdgeActive('CP') ? C_BLUE : 'rgba(255,255,255,0.5)'}
              fontSize="10"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              CP · Mongo
            </text>
          </g>

          {/* AP Badge */}
          <g
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected('AP')}
            opacity={isEdgeActive('AP') ? 1 : 0.3}
          >
            <rect
              x={355}
              y={237}
              width={90}
              height={26}
              rx={6}
              fill="#0d0e15"
              stroke={isEdgeActive('AP') ? C_ORANGE : 'rgba(255,255,255,0.1)'}
              strokeWidth={1}
            />
            <text
              x={400}
              y={254}
              fill={isEdgeActive('AP') ? C_ORANGE : 'rgba(255,255,255,0.5)'}
              fontSize="10"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              AP · Cassandra
            </text>
          </g>

          {/* Vertex Node C */}
          <g
            className="cap-node"
            onClick={() => setSelected(selected === 'CA' ? 'CP' : 'CA')}
            opacity={isNodeActive('C') ? 1 : 0.35}
          >
            <circle
              cx={400}
              cy={50}
              r={30}
              fill="#0f111a"
              stroke={C_YELLOW}
              strokeWidth={isNodeActive('C') ? 2.5 : 1}
            />
            <text
              x={400}
              y={46}
              fill={C_YELLOW}
              fontSize="14"
              fontWeight="900"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              C
            </text>
            <text
              x={400}
              y={62}
              fill="rgba(255,255,255,0.6)"
              fontSize="8"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              Consistencia
            </text>
          </g>

          {/* Vertex Node A */}
          <g
            className="cap-node"
            onClick={() => setSelected(selected === 'CA' ? 'AP' : 'CA')}
            opacity={isNodeActive('A') ? 1 : 0.35}
          >
            <circle
              cx={180}
              cy={250}
              r={30}
              fill="#0f111a"
              stroke={C_ORANGE}
              strokeWidth={isNodeActive('A') ? 2.5 : 1}
            />
            <text
              x={180}
              y={246}
              fill={C_ORANGE}
              fontSize="14"
              fontWeight="900"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              A
            </text>
            <text
              x={180}
              y={262}
              fill="rgba(255,255,255,0.6)"
              fontSize="8"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              Disponibilidad
            </text>
          </g>

          {/* Vertex Node P */}
          <g
            className="cap-node"
            onClick={() => setSelected(selected === 'CP' ? 'AP' : 'CP')}
            opacity={isNodeActive('P') ? 1 : 0.35}
          >
            <circle
              cx={620}
              cy={250}
              r={30}
              fill="#0f111a"
              stroke={C_BLUE}
              strokeWidth={isNodeActive('P') ? 2.5 : 1}
            />
            <text
              x={620}
              y={246}
              fill={C_BLUE}
              fontSize="14"
              fontWeight="900"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              P
            </text>
            <text
              x={620}
              y={262}
              fill="rgba(255,255,255,0.6)"
              fontSize="8"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
            >
              Tolerancia Partición
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Detail Glassmorphic Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="cap-card"
          style={{ borderColor: `${detail.badgeColor}44` }}
        >
          {/* Col 1: Guarantees */}
          <div className="cap-card-col">
            <div className="cap-card-label" style={{ color: detail.badgeColor }}>
              <ShieldCheck size={11} style={{ display: 'inline', marginRight: 4 }} />
              {detail.title}
            </div>
            <div className="cap-card-val">{detail.subtitle}</div>
            <div className="cap-card-sub" style={{ marginTop: 2 }}>
              {detail.guarantee}
            </div>
          </div>

          {/* Col 2: Database Systems */}
          <div className="cap-card-col">
            <div className="cap-card-label">
              <Database size={11} style={{ display: 'inline', marginRight: 4 }} />
              Sistemas Típicos
            </div>
            <div>
              {detail.databases.map((db) => (
                <span
                  key={db}
                  className="cap-tag"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {db}
                </span>
              ))}
            </div>
          </div>

          {/* Col 3: Compromise / Trade-off */}
          <div className="cap-card-col">
            <div className="cap-card-label" style={{ color: '#FF6B6B' }}>
              <Info size={11} style={{ display: 'inline', marginRight: 4 }} />
              Compromiso / Trade-off
            </div>
            <div className="cap-card-sub" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {detail.compromise}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
