import { HEAD_TOP_PATH } from '../game/hairline'
import type { PetId } from '../game/model'
import type { Nails, Paw } from '../game/nails'
import { PaintedNails } from './NailArt'

type Coat = { pet: PetId; fur: string; light: string; paint: string }

export function PetBody({ pet, fur, light, paint, nails, skip }: Coat & { nails: Nails; skip?: Paw }) {
  return <g data-pet-body={pet === 'pip' ? 'mouse' : 'moth'} strokeLinecap="round" strokeLinejoin="round">
    {pet === 'pip' ? <>
      <g className="pip-tail" fill="none">
        <path d="M336 433q43 35 82 4 23-18 26-41 3-17-10-15" stroke="#926d85" strokeWidth="16" />
        <path d="M336 433q43 35 82 4 23-18 26-41 3-17-10-15" stroke="#c89daa" strokeWidth="10.5" />
        <path d="M381 449q20 1 35-14m11-12q9-10 12-21" stroke="#e0b1bd" strokeWidth="2.6" />
      </g>
      <path d="M170 353q-56 20-45 79 4 29 39 37 87 23 172-2 39-11 39-41-2-54-48-73-90-32-157 0Z" fill={paint} stroke="#87768f" strokeWidth="4.2" />
      <path d="M194 369q-39 31-31 66 9 29 86 30 68-1 79-30 10-34-28-65Z" fill={light} stroke="#ae9ab1" strokeWidth="2.7" />
      <path d="M151 388q-9 7-13 17m211-12q9 8 12 20m-133-19 4 9 5-8m26 0 4 9 5-9" fill="none" stroke="#bcabc5" strokeWidth="3" />
      <PetPaw paw="Left toes" x={165} y={456} nails={nails} fur={fur} line="#8d7b95" />
      <PetPaw paw="Right toes" x={335} y={456} nails={nails} fur={fur} line="#8d7b95" />
      <PetPaw paw="Left fingers" x={213} y={433} nails={nails} fur={light} line="#97839c" />
      {skip !== 'Right fingers' && <PetPaw paw="Right fingers" x={287} y={433} nails={nails} fur={light} line="#97839c" />}
    </> : <>
      <g className="glimmer-wings" stroke="#aa7b94" strokeWidth="4">
        <path d="M236 382q-19-79-70-115-34-27-79-18-25 6-29 38-6 62 65 90-28 36 4 66 51 43 111-34Z" fill="#d4adbf" />
        <path d="M264 382q19-79 70-115 34-27 79-18 25 6 29 38 6 62-65 90 28 36-4 66-51 43-111-34Z" fill="#d4adbf" />
        <path d="M227 376q-29-60-82-87-34-17-71-14 2-13 23-15 71-5 130 116Zm46 0q29-60 82-87 34-17 71-14-2-13-23-15-71-5-130 116Z" fill="#e8c9d4" stroke="none" />
        <path d="M81 303q41 1 98 39-20-2-32 6 32 12 51 35-42-22-74-18-33-22-43-62Zm338 0q-41 1-98 39 20-2 32 6-32 12-51 35 42-22 74-18 33-22 43-62Z" fill="#f1d4b6" stroke="#c2949b" strokeWidth="2.8" />
        <path d="M130 393q25 18 80-4-16 33-44 39-33 4-36-17Zm240 0q-25 18-80-4 16 33 44 39 33 4 36-17Z" fill="#b990ac" stroke="none" />
        <path d="M101 327h.1m25 7h.1m32 17h.1m-14 62h.1m25-3h.1m230-83h.1m-25 7h.1m-32 17h.1m14 62h.1m-25-3h.1" stroke="#fff2d0" strokeWidth="6" />
      </g>
      <path d="M211 384q-29 43 11 74 24 23 28 26 25-19 36-38 19-33-1-60Z" fill={fur} stroke="#a87980" strokeWidth="3.5" />
      <path d="M221 438q28 15 58 0m-50 14q23 11 43 0m-36 13q15 7 28 0" fill="none" stroke="#edbda9" strokeWidth="4.8" />
      <path d="M213 326q-32 10-35 37l10-2q-12 12-9 28l14-6q-2 22 17 32l6-9q16 18 34 23 18-5 34-23l6 9q19-10 17-32l14 6q3-16-9-28l10 2q-3-27-35-37Z"
        fill={light} stroke="#ba8d91" strokeWidth="3.8" />
      <path d="M196 367q12 4 21 18-1-10 4-13m83-5q-12 4-21 18 1-10-4-13m-43 32 14 10 14-10" fill="none" stroke="#fff0d6" strokeWidth="3.7" />
      <path d="M197 384q-23 3-36 21l-8 18m150-39q23 3 36 21l8 18" fill="none" stroke="#a8767b" strokeWidth="8" />
      <path d="M217 424q-16 12-25 33m91-33q16 12 25 33" fill="none" stroke="#a8767b" strokeWidth="8" />
      <PetPaw paw="Left toes" x={193} y={454} nails={nails} fur={fur} line="#a87980" />
      <PetPaw paw="Right toes" x={307} y={454} nails={nails} fur={fur} line="#a87980" />
      <PetPaw paw="Left fingers" x={191} y={393} nails={nails} fur={light} line="#ac8082" />
      {skip !== 'Right fingers' && <PetPaw paw="Right fingers" x={309} y={393} nails={nails} fur={light} line="#ac8082" />}
    </>}
  </g>
}

export function PetPaw({ paw, x, y, nails, fur, line }: { paw: Paw; x: number; y: number; nails: Nails; fur: string; line: string }) {
  const front = paw.endsWith('fingers')
  return <g transform={`translate(${x} ${y})`} pointerEvents="none">
    <ellipse cy="4" rx={front ? 21 : 24} ry={front ? 14 : 16} fill={fur} stroke={line} strokeWidth="2.8" />
    <g transform={`translate(0 9) scale(${front ? .18 : .24} -.15)`}><PaintedNails paw={paw} nails={nails} /></g>
  </g>
}

export function PetHead({ pet, fur, light, paint }: Coat) {
  const mouse = pet === 'pip'
  return <g stroke={mouse ? '#88748e' : '#ab7886'} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
    {mouse ? <>
      {[1, -1].map(side => <g key={side} className={side === 1 ? 'ear ear-left' : 'ear ear-right'}>
        <g transform={side === 1 ? undefined : 'translate(500 0) scale(-1 1)'}>
          <path d="M185 218q-43 5-77-26-26-26-14-56 15-35 54-34 47 1 57 48 4 43-20 68Z" fill={fur} />
          <path d="M177 198q-34 4-57-25-15-21-3-39 13-19 37-14 34 7 34 38 0 24-11 40Z" fill="#dbb0c1" stroke="#b48caa" strokeWidth="3" />
          <path d="M127 142q-9 19 8 37" fill="none" stroke="#efc7d1" strokeWidth="4.5" />
        </g>
      </g>)}
      <path d={`${HEAD_TOP_PATH}c5 18 16 38 16 55q-2 35-43 50l-37 19q-19 10-38 0l-38-19q-41-16-43-50 0-23 18-54Z`} fill={paint} />
      <path d="M208 287q23-1 42 18 20-19 43-18 31 4 36 29-17 19-53 39l-15 10q-11 7-22 0l-15-10q-36-20-53-39 5-25 37-29Z"
        fill={light} stroke="none" />
      <ellipse cx="188" cy="292" rx="14" ry="10" fill="#dfa5af" opacity=".72" stroke="none" />
      <ellipse cx="312" cy="292" rx="14" ry="10" fill="#dfa5af" opacity=".72" stroke="none" />
    </> : <>
      <g className="glimmer-antennae" fill="none" stroke="#aa7885" strokeWidth="6">
        <path d="M205 205q-19-73-55-88-13-5-24 2 5-18 24-15m145 101q19-73 55-88 13-5 24 2-5-18-24-15" />
        <path d="M130 117q-20 6-24-4 1-12 22-11 19 3 20 14Zm240 0q20 6 24-4-1-12-22-11-19 3-20 14Z" fill="#e3acb2" strokeWidth="3.6" />
      </g>
      <path d={`${HEAD_TOP_PATH}q17 13 17 44 1 40-24 48l-4 9-17-3-9 10-20-4-8 9-18-4-18 4-8-9-20 4-9-10-17 3-4-9q-25-8-24-48 0-31 18-43Z`} fill={paint} />
      <path d="M181 287q17-12 40 4l29 8 30-8q23-16 39-4 18 22-2 43-16 14-67 17-51-3-67-17-20-21-2-43Z" fill={light} opacity=".77" stroke="none" />
      <path d="M179 292h.1m10 4h.1m122 0h.1m10-4h.1" fill="none" stroke="#aa7885" strokeWidth="3.5" opacity=".73" />
    </>}
  </g>
}

export function PetNose({ pet }: { pet: PetId }) {
  return pet === 'pip' ? <g stroke="#916d85" strokeLinecap="round" strokeLinejoin="round">
    <path d="M235 294q3-8 15-5 12-3 15 5 0 7-15 13-15-6-15-13Z" fill="#ba7a93" strokeWidth="2.8" />
    <path d="M241 294q4-2 9-1" fill="none" stroke="#eabac2" strokeWidth="2.6" />
    <path d="M216 312q-36-14-63-11m61 17q-40-1-67 9m71-4q-31 11-47 28m113-39q36-14 63-11m-61 17q40-1 67 9m-71-4q31 11 47 28"
      fill="none" strokeWidth="2.8" />
    <path d="M243 318h14v10q0 4-7 4t-7-4Z" fill="#fff1dd" strokeWidth="1.8" />
    <path d="M250 320v10" strokeWidth="1.2" />
  </g> : <g fill="#ac737e">
    <path d="M242 302q8-6 16 0-3 5-8 5t-8-5Z" />
    <path d="M203 299h.1m9 5h.1m76 0h.1m9-5h.1" stroke="#c78c91" strokeWidth="5" strokeLinecap="round" />
  </g>
}
