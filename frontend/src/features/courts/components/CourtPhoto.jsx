import { useState } from 'react';
import court1 from '../../../assets/courts/court-1.jpg';
import court2 from '../../../assets/courts/court-2.jpg';
import court3 from '../../../assets/courts/court-3.jpg';
import court4 from '../../../assets/courts/court-4.jpg';
import court5 from '../../../assets/courts/court-5.jpg';
import court6 from '../../../assets/courts/court-6.jpg';

const indoorPhotos = [
    { court: 'Sân 1', src: court1, file: 'Guangzhou_Metro_Pickleball_Center,_Pazhou_Station,_Guangzhou_Metro_20251002.jpg', author: 'Jasonjiang.1998', license: 'by-sa' },
    { court: 'Sân 2', src: court2, file: 'Opelika_Sportsplex_Pickleball_Court.jpg', author: 'Spellck', license: 'by-sa', position: '50% 65%' },
    { court: 'Sân 4', src: court4, file: 'Milwaukee_November_2022_34_(Plankinton_Arcade_pickleball_court).jpg', author: 'Michael Barera', license: 'by-sa', position: '50% 90%' },
];

const outdoorPhotos = [
    { court: 'Sân 3', src: court3, file: 'McKey_Park_pickleball_courts.jpg', author: 'Michael Rivera', license: 'by' },
    { court: 'Sân 5', src: court5, file: 'Aerial_Pickleball_Courts.jpg', author: 'TheVillagesFL', license: 'by-sa' },
    { court: 'Sân 6', src: court6, file: 'Pickleball_courts_at_Wollman_Rink_April_2025.jpg', author: 'Erictleung', license: 'by-sa', position: '50% 75%' },
];

export default function CourtPhoto({ court, className, creditClassName, loading, showAttribution = false }) {
    const [failedImage, setFailedImage] = useState(null);
    const image = court.image?.trim();
    const useCourtImage = image && image !== failedImage;
    const photos = court.court_type === 'INSIDE' ? indoorPhotos : outdoorPhotos;
    const photoIndex = Math.abs(Number(court.id) || 0) % photos.length;
    const photo = photos.find(({ court: sampleName }) => sampleName === court.name) ?? photos[photoIndex];

    const source = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}`;
    const license = `https://creativecommons.org/licenses/${photo.license}/4.0/`;

    return (
        <>
            <img
                src={useCourtImage ? image : photo.src}
                alt={useCourtImage ? court.name : 'Ảnh minh họa sân pickleball'}
                className={className}
                style={useCourtImage ? undefined : { objectPosition: photo.position }}
                loading={loading}
                decoding="async"
                onError={useCourtImage ? () => setFailedImage(image) : undefined}
            />
            {!useCourtImage && (
                <span className={creditClassName}>
                    <a href={source} target="_blank" rel="noreferrer" title={`Ảnh minh họa của ${photo.author}`}>
                        Ảnh minh họa{showAttribution && ` · ${photo.author}`}
                    </a>
                    {showAttribution && (
                        <>
                            {' · '}
                            <a href={license} target="_blank" rel="noreferrer">
                                CC {photo.license.toUpperCase()} 4.0
                            </a>
                            {' · Đã thu nhỏ'}
                        </>
                    )}
                </span>
            )}
        </>
    );
}
