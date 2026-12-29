import { AUDIO_SAMPLE } from '@/data/books'
import { AudioSamplePlayer } from './audio-sample-player'

/** El reproductor con su pie. En inglés aclara el idioma de la grabación. */
export function AudioSample({ en }: { en: boolean }) {
  return (
    <div>
      <AudioSamplePlayer {...AUDIO_SAMPLE} en={en} />
      <p className="bk-player-note">
        {en
          ? 'Official excerpt. This sample is from the Spanish edition.'
          : 'Muestra oficial del audiolibro.'}
      </p>
    </div>
  )
}
