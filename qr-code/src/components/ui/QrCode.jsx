import { useState } from "react"
import { UI_TEXT } from "../constants/strings";

const apiUrl = import.meta.env.VITE_API_URL;

function QrCode() {
    const [img, setImg] = useState("")
    const [loading, setLoading] = useState(false)
    const [qrData, setQrData] = useState(import.meta.env.VITE_DEFAULT_QR_DATA)
    const [qrsize, setQrSize] = useState("150")

    const generateQr = async() => {
        setLoading(true)
        try{
            const url = `${apiUrl}create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrData)}`
            setImg(url)
        }catch (error) {
            console.error("Error generating QR Code", error)
        }finally {
            setLoading(false)
        }
    }

    const downloadQr = () => {
        fetch(img) 
          .then((response) => response.blob())
          .then((blob) => {
            const link = document.createElement("a")
            link.href = URL.createObjectURL(blob)
            link.download = "qrcode.png"
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
          })
          .catch((error) => {
            console.error("Error downloading QR Code", error)
          })
    }
    return(
        <div className="app-container">
            <h1>{UI_TEXT.QR_CODE_GENERATOR}</h1>
            { loading && <p>Loading...</p>}
             { img && <img src={img} className="qr-code-image"/>}
            <div>
                <label htmlFor="dataInput" className="input-label">
                    {UI_TEXT.DATA_FOR_QR_CODE}
                </label>
                <input type="text" value={qrData} id="dataInput"  placeholder="Enter data for QR Code" 
                onChange={(e) => setQrData(e.target.value)}
                />
                <label htmlFor="sixeInput" className="input-label">
                    {UI_TEXT.IMAGE_SIZE}
                </label>
                <input type="text" value={qrsize} id="sizeInput" placeholder="Enter image size" 
                onChange={(e) => setQrSize(e.target.value)}
                />
                <button className="generate-button" disabled={loading}
                 onClick={generateQr}>
                    <span className="generate-icon">📱</span>
                    {UI_TEXT.GENERATE_CODE}
                </button>
                <button className="download-button" onClick={downloadQr}>
                  <span className="download-icon">⏬</span>
                    {UI_TEXT.DOWNLOAD_CODE}
                </button>
                <button className="search-button" onClick={() => window.open(qrData, "_blank")}>
                   <span className="google-search">🔍</span>
                    {UI_TEXT.SEARCH}
                </button>

             </div>
            <p className="footer">
                Designed By<a href="#">{UI_TEXT.OWNER}</a>
            </p>
        </div>
    )
}
export default QrCode