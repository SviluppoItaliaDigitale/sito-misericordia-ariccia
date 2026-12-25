---
name: 3d-builds
description: Progetta oggetti fisici in 3D con «3D Builds» di Claude (modello da girare e misurare sullo schermo, prove di resistenza stimate, file STL, 3MF e STEP) secondo le regole di stampa di Alessandro. Usala quando Alessandro chiede un oggetto da stampare in 3D, un supporto, un gancio, una scatola, un ricambio, di modificare o convertire un file STL, 3MF o STEP, o quando nomina «3D Builds».
---

# 3D Builds

Cosa fa: porta ogni sessione a usare «3D Builds», il tipo di progetto 3D di Anthropic (beta dal 21/12/2026), già compreso nell'account di Alessandro. Non c'è niente da installare e niente da pagare.
Origine: skill scritta per Alessandro Cuollo il 25/12/2026. Le istruzioni di Anthropic non sono copiate qui: cambiano a ogni versione e si leggono ogni volta.

## Come si parte
1. Servono gli strumenti degli artifact (server `claude-artifacts` o strumento Artifact). Se mancano, dillo e usa OpenSCAD con l'agente `stampa-3d`.
2. Cerca «3D Builds» con `list_types`, poi leggi le istruzioni della versione corrente con `describe_type` (identificativo `8cb0ad20-41d2-4cbc-a6e0-5db7842d7614`) e seguile.
3. Chiedi solo ciò che cambia il pezzo: a che cosa si aggancia, le misure prese con il calibro, chi lo stampa e con che materiale.
4. Crea il progetto con `create_from_type`, dai il link ad Alessandro ed esporta STL o 3MF per la stampa, STEP per altri programmi CAD.

## Regole nostre, sempre valide
- Prima di consegnare passa dall'agente `stampa-3d`: pareti, tolleranze, supporti, materiale (PETG o ASA all'esterno, mai PLA al sole).
- Non si stampano: oggetti a contatto ripetuto con cibo e bevande, dispositivi di protezione, parti che reggono persone, pezzi medici o di sicurezza certificati.
- Prove di resistenza e simulazioni sono stime. Si scrive che cosa è solo calcolato e si chiede una stampa di prova prima di pubblicare o ordinare.
- I modelli già pubblicati si cambiano nel loro sorgente nel repository (`scripts/stampa-3d/`), non con una copia fatta qui.
- Chi apre il progetto ne vede tutti i file: niente dati personali, nomi o indirizzi. Il progetto nasce privato; lo condivide Alessandro.
