import { message } from 'antd'
import axios from 'axios'
import React from 'react'

function DeleteObject({ id, refresh }) {
    const deleteObjct = async () => {
        const resp = await axios.delete('https://hdpicks-main-server.vercel.app/fileObjectDelete', {
            data: { id: id._id }
        })
        if (resp.data.status == 200) {
            message.success("Successfull Delete Object")
            refresh()
        }
        if (id.imageData[0].key) {
            const response = await axios.delete('https://hspiks-image-server.vercel.app/delete', {
                data: { key: id.imageData[0].key }
            })
            console.log("Response From DELETE Copmo", response.data.status)
        }
    }
    return (
        <>
            <button className='btn btn-danger w-100' onClick={deleteObjct} style={{ fontSize: "13px" }}><i className="fa-solid fa-trash me-3"></i> Delete</button>
        </>
    )
}

export default DeleteObject