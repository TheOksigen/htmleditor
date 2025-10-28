import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from "firebase/firestore"
import { db } from "../firebase"
import { Button } from "antd"
import { PlayCircleOutlined, FormatPainterOutlined } from "@ant-design/icons"
import Editor from "@monaco-editor/react"

const defaultCode = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Hello Firestore!</title>
  </head>
  <body>
    <h1>Hello world 👋</h1>
    <p>This document is synced with Firestore in real time.</p>
  </body>
</html>`

export default function EditorPage() {
    const { id } = useParams()
    console.log(id)
    const [code, setCode] = useState(defaultCode)
    const [preview, setPreview] = useState(defaultCode)

    useEffect(() => {
        if (!id) return

        const docRef = doc(db, "html-codes", id)
        const unsubscribe = onSnapshot(docRef, async (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.data()
                if (data?.code && data.code !== code) {
                    setCode(data.code)
                    setPreview(data.code)
                }
            } else {
                await setDoc(docRef, { code: defaultCode, createdAt: Date.now() })
            }
        })


        return () => unsubscribe()
    }, [id])

    const handleEditorChange = (value) => {
        if (value) {
            setCode(value)
        }
    }

    const handleRun = async () => {
        setPreview(code)
        await updateDoc(doc(db, "html-codes", id), { code })
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#fafafa" }}>
            {/* Toolbar */}
            <div style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e8e8e8",
                background: "#ffffff"
            }}>
                <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={handleRun}
                    style={{ marginRight: "10px" }}
                >
                    Run & Save
                </Button>
                <Button icon={<FormatPainterOutlined />}>Format</Button>
            </div>

            {/* Main */}
            <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
                {/* Editor */}
                <div style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    background: "#ffffff",
                    borderBottom: "1px solid #e8e8e8",
                    minHeight: 0
                }}>
                    <div style={{
                        padding: "8px 16px",
                        background: "#f5f5f5",
                        color: "#333",
                        fontSize: "12px",
                        borderBottom: "1px solid #e8e8e8"
                    }}>
                        index.html
                    </div>
                    <Editor
                        height="100%"
                        defaultLanguage="html"
                        value={code}
                        onChange={handleEditorChange}
                        theme="light"
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            lineNumbers: "on",
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            tabSize: 2,
                            wordWrap: "on",
                        }}
                    />
                </div>

                {/* Preview */}
                <div style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    background: "#ffffff",
                    minHeight: 0
                }}>
                    <div style={{
                        padding: "8px 16px",
                        background: "#f5f5f5",
                        color: "#333",
                        fontSize: "12px",
                        borderBottom: "1px solid #e8e8e8"
                    }}>
                        Preview
                    </div>
                    <iframe
                        srcDoc={preview}
                        style={{
                            width: "100%",
                            flex: 1,
                            border: "none",
                            background: "white"
                        }}
                        title="preview"
                        sandbox="allow-scripts"
                    />
                </div>
            </div>
        </div>
    )
}
