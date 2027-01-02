import type { WebGLRenderer } from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'

let shared: KTX2Loader | null = null

/** Un solo transcoder para todos los visores. Dos instancias disparan el aviso de Three. */
export function sharedKtx2(renderer: WebGLRenderer) {
  if (!shared) {
    shared = new KTX2Loader()
    shared.setTranscoderPath('/basis/')
  }
  shared.detectSupport(renderer)
  return shared
}
