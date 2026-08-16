import React from 'react'
import { useState } from "react";
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";
import { storagedb } from './firebase';


const StorageCompo = () => {
        const [progress, setProgress] = useState(0);
        const [imageUrl, setImageUrl] = useState("");
        const [storageRef, setStorageRef] = useState(null);

        const handleFile = (e) => {
            const file = e.target.files[0];

            if (!file) return;

            const fileRef = ref(storagedb, `images/${file.name}`);

            setStorageRef(fileRef);

            const uploadTask = uploadBytesResumable(fileRef, file);

            uploadTask.on(
                "state_changed",

                // Upload progress
                (snapshot) => {
                    const percentage =
                        (snapshot.bytesTransferred / snapshot.totalBytes) * 100;

                    setProgress(percentage);
                },

                // Error
                (error) => {
                    console.log(error);
                },

                // Upload complete
                async () => {
                    const url = await getDownloadURL(uploadTask.snapshot.ref);

                    setImageUrl(url);
                }
            );
        };

        const handleDelete = async () => {
            if (!storageRef) return;

            await deleteObject(storageRef);

            setImageUrl("");
            setProgress(0);
            setStorageRef(null);
        };
        return (
            <div>
                <h2>welcome to the page of Uploading files and images</h2>
                <input type="file" onChange={handleFile} />

                <p>Uploaded: {Math.round(progress)}%</p>

                {imageUrl && (
                    <img
                        src={imageUrl}
                        alt="Uploaded"
                        width="200"
                        onClick={handleDelete}
                        style={{ cursor: "pointer" }}
                    />
                )}
            </div>
        )
    }

    export default StorageCompo;
