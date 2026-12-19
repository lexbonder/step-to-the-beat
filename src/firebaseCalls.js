import { getDatabase } from 'firebase/database';

// firebase.database().ref().child(id)
export const getUserContent = (id) => {
    const db = getDatabase();
    return db.once('value', (snap) => snap);
};

export const userContentToFirebase = (id, savedSpms, savedGenres) => {
    const spms = getDatabase().child('savedSpms');
    spms.set(savedSpms);

    const genres = getDatabase().child('savedGenres');
    genres.set(savedGenres);
};

export const seedToFirebase = (id, seed) => {
    const seedToSave = getDatabase().child('savedSeeds').child(seed.id);
    seedToSave.set(seed);
};

export const deleteFirebaseSeed = (userId, seedId) => {
    const seedToDelete = getDatabase().child(userId).child('savedSeeds').child(seedId);
    seedToDelete.remove();
};
