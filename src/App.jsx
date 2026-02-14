import React from 'react'
import { useState ,useEffect } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { FiDownload, FiCopy, FiCheck, FiX } from 'react-icons/fi'
import { BsQrCode } from 'react-icons/bs'
function SimpleQRGenerator() {
  const [inputText, setInputText] = useState('')
  const [copied, setCopied] = useState(false)
  const handleDownload = () => {
    const canvas = document.querySelector('canvas')
    if (!canvas) return
    const pngUrl = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream')
    const link = document.createElement('a')
    link.href = pngUrl
    link.download = 'qr-code.png'
    link.click()
  }
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => {
        setCopied(false)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inputText)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }
  const handleClear = () => {
    setInputText('')
  }
  return (

    <div>
      <div className='min-h-screen w-full flex items-center justify-center bg-[#7C6B51] p-4'>
        <div className='w-full max-w-md p-8 bg-[#E2CEAE] rounded-3xl shadow-lg shadow-black/40 hover:scale-2xl flex flex-col items-center hover:scale-105 transition-all ease-in-out duration-400'>
        <div className='flex flex-col items-center mb-6'>
          <div className='w-18 h-18 flex items-center justify-center rounded-full bg-[#312B1E] shadow-md shadow-black/30'>
            <BsQrCode className='w-10 h-10 text-white'/>
          </div>
          <h1 className='text-2xl font-bold text-gray-800 mt-4'>QR Code Generator</h1>
          <p className='text-gray-600'>Generate QR codes for any text or URL</p>
        </div>
        <textarea value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder='Type text or URL...' className='w-full mb-5 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none resize-none text-gray-700 placeholder-gray-400 shadow-sm transition duration-400'/>
          <div className='mb-5 flex items-center justify-center w-full'>
            <div className='bg-white border border-gray-200 rounded-2xl shadow-sm flex items-center justify-center p-4 min-h-[200px] w-full'>
              {inputText.trim() ? ( <QRCodeCanvas value={inputText} size={180} className='rounded'/>
              ) : (
                <BsQrCode className='w-16 h-16 mb-2 text-gray-300'/>
               )
              }
            </div>
          </div>
          <div className='flex sm:flex-row flex-col w-full gap-3 mb-2'>
           <div className="flex sm:flex-row flex-col w-full gap-3 mb-2">
  <button
    onClick={handleDownload}
    disabled={!inputText.trim()}
    className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300 disabled:bg-gray-200 disabled:hover:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed active:scale-95"
  >
    <FiDownload className="w-5 h-5" />
    Download
  </button>

  <button
    onClick={handleCopy}
    disabled={!inputText.trim()}
    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-300 disabled:bg-gray-200 disabled:hover:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed active:scale-95"
  >
    {copied ? (
      <FiCheck className="w-5 h-5 text-white" />
    ) : (
      <FiCopy className="w-5 h-5 text-white" />
    )}
    {copied ? "Copied!" : "Copy"}
  </button>

  <button
    onClick={handleClear}
    disabled={!inputText.trim()}
    className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300 disabled:bg-gray-200 disabled:hover:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed active:scale-95"
  >
    <FiX className="w-5 h-5" />
    Clear
  </button>
</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SimpleQRGenerator
