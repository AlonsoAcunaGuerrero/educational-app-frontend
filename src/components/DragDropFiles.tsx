import { useRef, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import fileIcon from '../img/FileIcon.png';

export default function DragDropFiles(){
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [files, setFiles] = useState<FileList>();

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    }

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setFiles(event.dataTransfer.files);
        console.log(event.dataTransfer.files);
    }

    const handleButtonClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFilesInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const selectedFiles: FileList | null = event.target.files;

        if(selectedFiles){
            setFiles(selectedFiles);
        }
    };

    const removeFile = (id: number) => {
        if(files){
            let filesList: File[] = Array.from(files);
            const dataTransfer = new DataTransfer();

            filesList.forEach((file: File, index: number) => {
                if(index != id){
                    dataTransfer.items.add(file);
                }
            });

            setFiles(dataTransfer.files);
        }
    }

    return( 
        <div className="relative flex min-h-[250px] max-h-full w-full border-2 p-2"
            onDragOver={handleDragOver}
            onDrop={handleDrop}>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 w-full">
                {
                    files ?
                    Array.from(files).map((file, index) =>
                    <FileSlot file={file} index={index} onDelete={removeFile} />) : null
                }
            </ul>

            {
                !(files != undefined && files.length > 0) ? 
                <div className="absolute flex flex-col justify-center items-center z-0
                    text-[1.25em] lg:text-[2em] inset-0 text-gray-400 gap-2">
                    <span className="text-center">Drag and Drop Files to Upload</span>
                    <span>Or</span>
                    <input
                        type="file"
                        accept="image/*" // Puedes ajustar los tipos de archivos aceptados según tus necesidades
                        ref={fileInputRef}
                        hidden
                        multiple
                        onChange={handleFilesInputChange}
                    />
                    <button onClick={handleButtonClick} className="bg-black text-white rounded ring-4 ring-black
                        hover:bg-white hover:text-black transition-colors delay-[50ms] duration-[50ms]
                        py-2 px-4">Select Files</button>
                </div>  : null 
            }
            
        </div>
    );
}

interface FileProp{
    file: File;
    index: number;
    onDelete: (id: number) => void;
}

function FileSlot(prop : FileProp){
    const [base64Image, setBase64Image] = useState<string | null>(null);
    const fileType: String = prop.file.type.split("/")[0].toLowerCase();
    const fileExtension: String = prop.file.type.split("/")[1].toLowerCase();
    
    if (prop.file && fileType == 'image') {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          setBase64Image(base64String);
        };

        reader.readAsDataURL(prop.file);
    }

    return(
        <li className="relative flex flex-col border p-2" key={prop.index}>
            <div className="relative flex justify-center items-center rounded p-1 border min-w-[150px] h-full">
                {
                    fileType == "image" ?
                    base64Image && <img src={base64Image} alt="File preview" className="object-cover" />
                    : 
                    <img src={fileIcon.src} alt="File preview" className="object-cover" />
                }

                <button className="absolute top-0 right-0 h-6 w-6 
                    flex justify-center items-center bg-black text-white ring-4 ring-black
                    hover:bg-white hover:text-black transition delay-[50ms] duration-[50ms]
                    p-1 text-[1.25em] rounded-full"
                    onClick={() => prop.onDelete(prop.index)}>
                    <FaXmark />
                </button>
            </div>

            

            <span><span className="font-bold">Type: </span>{fileExtension}</span>

            <span className="font-bold truncate ">{prop.file.name}</span>
        </li>
    )
}