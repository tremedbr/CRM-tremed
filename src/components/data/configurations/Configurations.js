import { useState } from "react";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

// Mesmos dados usados em Rejections.js
const initialServices = {
    consulta: "Consulta",
    acompanhamento: "Acompanhamento",
    "acompanhamento-personalizado": "Acompanhamento personalizado",
    injetavel: "Injetável",
};

const initialReasons = {
    valor: "Valor",
    localizacao: "Localização",
    "servico-indisponivel": "Serviço Indisponível",
    "alinhamento-conjuge": "Alinhamento Cônjuge",
    "interesse-medicacao": "Interesse em Medicação",
    outros: "Outros",
};

export default function SettingsPage() {
    const [services, setServices] = useState(initialServices);
    const [reasons, setReasons] = useState(initialReasons);
    const [newService, setNewService] = useState("");
    const [newServiceKey, setNewServiceKey] = useState("");
    const [newReason, setNewReason] = useState("");
    const [newReasonKey, setNewReasonKey] = useState("");

    const addService = () => {
        if (newServiceKey.trim() && newService.trim() && !services[newServiceKey]) {
            setServices({ ...services, [newServiceKey]: newService });
            setNewService("");
            setNewServiceKey("");
        }
    };

    const addReason = () => {
        if (newReason.trim() && !reasons.some(r => r.name === newReason)) {
            setReasons([...reasons, { name: newReason, id: newReason.toLowerCase().replace(/\s/g, "-") }]);
            setNewReason("");
            setNewReasonKey("");
        }
    };

    const deleteService = (key) => {
        const updated = { ...services };
        delete updated[key];
        setServices(updated);
    };

    const deleteReason = (key) => {
        const updated = { ...reasons };
        delete updated[key];
        setReasons(updated);
    };
    return (
        <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>
            {/* <h3 style={{ marginTop: "10px", margin: "15px"}}>
                        Configurações
                    </h3> */}
            <Card
                title={
                    <div style={{ display: "flex", alignItems: "center" }}>
                        Serviços disponíveis
                    </div>
                }
                style={{ marginTop: "10px", margin: "15px" }}
                className="p-m-3 card"
            >
                {Object.entries(services).map(([key, value]) => (
                    <div className="item-config">
                        <div style={{ display: "flex", alignItems: "center" }}>
                            <span style={{
                                display: "inline-block",
                                width: 9,
                                height: 9,
                                borderRadius: "50%",
                                background: "#2196f3"
                            }} />
                            <p style={{ textAlign: "center", marginBottom: 0, marginLeft: "8px" }}><b>{value}</b><span style={{ color: "rgb(107 114 158 / var(--tw-text-opacity, 1))", marginLeft: "5px", fontSize: "13px" }}> ({key})</span> </p>
                        </div>
                        <div>
                            <i className="pi pi-times delete-option" onClick={() => deleteService(key)}></i>
                        </div>
                    </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <InputText
                        type="text"
                        value={newService}
                        onChange={e => setNewService(e.target.value)}
                        placeholder="Nome do serviço"
                        style={{ flex: 2, borderRadius: 6, border: "1px solid #ccc", padding: 8 }}
                    />
                    <InputText
                        type="text"
                        value={newServiceKey}
                        onChange={e => setNewServiceKey(e.target.value)}
                        placeholder="Chave"
                        style={{ flex: 1, borderRadius: 6, border: "1px solid #ccc", padding: 8 }}
                    />

                    <Button onClick={addService} style={{ borderRadius: 6, padding: "6px 16px" }} label="Adicionar" icon="pi pi-plus"></Button>
                </div>
            </Card>
            <Card
                title={
                    <div style={{ display: "flex", alignItems: "center" }}>
                        Motivos de Objeção
                    </div>
                }
                style={{ marginTop: "10px", margin: "15px" }}
                className="p-m-3 card"
            >
                {Object.entries(reasons).map(([key, value]) => (
                    <div key={key} className="item-config">
                        <div style={{ display: "flex", alignItems: "center" }}>
                            <span style={{
                                display: "inline-block",
                                width: 9,
                                height: 9,
                                borderRadius: "50%",
                                background: "#f38321"
                            }} />
                            <p style={{ textAlign: "center", marginBottom: 0, marginLeft: "8px" }}><b>{value}</b><span style={{ color: "rgb(107 114 158 / var(--tw-text-opacity, 1))", marginLeft: "5px", fontSize: "13px" }}> ({key})</span> </p>
                        </div>
                        <div>
                            <i className="pi pi-times delete-option" onClick={() => deleteReason(key)}></i>
                        </div>
                    </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <InputText
                        type="text"
                        value={newReason}
                        onChange={e => setNewReason(e.target.value)}
                        placeholder="Nome do motivo"
                        style={{ flex: 2, borderRadius: 6, border: "1px solid #ccc", padding: 8 }}
                    />
                    <InputText
                        type="text"
                        value={newReasonKey}
                        onChange={e => setNewReasonKey(e.target.value)}
                        placeholder="Chave"
                        style={{ flex: 1, borderRadius: 6, border: "1px solid #ccc", padding: 8 }}
                    />

                    <Button onClick={addReason} style={{ borderRadius: 6, padding: "6px 16px" }} label="Adicionar" icon="pi pi-plus"></Button>
                </div>
            </Card>
        </div>
    );
}