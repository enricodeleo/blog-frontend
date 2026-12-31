---
title: "Nessuno ha rotto niente"
description: "Un agente ha scritto codice corretto, testato e ben spiegato. Ho chiuso la pull request lo stesso, perché non era giusta per quel sistema."
date: "2027-01-14T10:00:00.000Z"
categories:
  - "dev"
  - "ai"
tags:
  - "ai"
  - "engineering"
  - "tech-debt"
  - "build-in-public"
translation: "/en/nobody-broke-anything"
sticky: false
---

_Un agente ha scritto codice corretto, testato e ben spiegato. Ho chiuso la pull request lo stesso._

_(Anche disponibile in inglese: [Nobody broke anything](/en/nobody-broke-anything).)_

Una notte di ottobre ho chiuso una pull request che funzionava.

Serviva il numero di notifiche non lette, quello del pallino sulla campanella. La PR aggiungeva un endpoint dedicato: 254 righe, con documentazione e permessi a posto, e 2.759 test che passavano tutti.

L'aveva scritta un agente. Aveva anche considerato la strada che avrei preferito, cioè un filtro sulle notifiche esistenti, e l'aveva scartata con un buon motivo: un cliente avrebbe potuto vedere cosa avevano letto i colleghi.

Il progetto è un gestionale per un settore di nicchia, pieno di norme, costruito su una mia versione modificata di Sails.js. Un modello non ne ha visti molti così. L'idea di fondo dell'architettura però è semplice: le operazioni comuni passano da un CRUD generico, e non si scrive un controller per ogni esigenza. Nelle istruzioni per gli agenti c'era scritto da due mesi.

Sei minuti dopo, al posto di quella PR ce n'era un'altra, con il filtro e con il problema dei colleghi risolto. Era più lunga della prima: 313 righe.

## Quando servono più righe

Si dice che il codice migliore è quello che non scrivi, e di solito sono d'accordo. In questo caso le righe in più servivano.

Nella prima versione "non letta" esisteva solo dentro un endpoint, che restituiva un numero. Nella seconda è una proprietà della notifica rispetto a chi la guarda, quindi la si può usare in qualsiasi ricerca, insieme alle altre condizioni. Il pallino è il primo caso, e per il prossimo non servirà un altro controller.

Un mese dopo abbiamo cambiato il modo in cui le notifiche vengono recuperate, e quel filtro ha continuato a funzionare. Passa dalle relazioni tra i dati, come le altre ricerche, quindi è bastato aggiornare quelle. L'endpoint dedicato aveva una query sua, e qualcuno avrebbe dovuto ricordarsi di aggiornarla.

È anche una descrizione più fedele di come stanno le cose: una notifica può essere letta per me e non letta per te. Se quelle righe fossero servite solo a prepararsi a un futuro che nessuno aveva chiesto, le avrei tolte. È lavoro in più oggi, per non doverne fare molto di più quando le eccezioni saranno dieci e nessuno saprà quale fa fede.

## Una deriva che si presenta bene

Gli agenti prendono scorciatoie come le abbiamo sempre prese noi. Le nostre, però, di solito si riconoscevano: un nome messo a caso, un TODO, i test rimandati a dopo. Chi faceva la review sapeva dove guardare.

Quella PR aveva un nome sensato, i test, la documentazione e un paragrafo che spiegava perché l'altra strada era stata scartata. Era più curata di tante cose che ho scritto io di fretta. Ed è facile approvare una cosa curata, perché la cura di solito vuol dire che qualcuno ci ha pensato. Qui qualcuno aveva pensato bene all'endpoint, e molto meno al sistema in cui doveva entrare.

Ogni aggiunta di questo tipo, presa da sola, si può difendere. Il danno si vede quando le metti in fila. Nello stesso progetto la regola che decide il ruolo di una persona era scritta in tre posti. Le copie coincidevano, ma niente garantiva che avrebbero continuato a farlo. Riportarla in un posto solo ha toccato diciotto file.

Le issue sono quasi sempre chiare, i modelli sono i migliori disponibili e oltre a me c'è un altro sviluppatore, eppure capita. Se smetti di guardare da vicino, dopo qualche mese hai un software ordinato, testato e documentato che non segue più l'idea con cui era nato.

Maria Cristina Longo e Rosario Faraci parlano di _knowledge debt_ in [uno studio](https://doi.org/10.7433/s131.2026.12) per cui mi hanno intervistato, e che cita anche [Velocità senza giudizio](/velocita-senza-giudizio). Te ne accorgi quando devi modificare qualcosa e nessuno sa più dire perché è fatto così. In quell'intervista dicevo che intervenire dopo è sempre stato più complicato, ma che prima potevi almeno chiedere al collega come aveva fatto. Adesso l'altro non esiste, perché è un agente.

## Giusto per quel sistema

Su come deve essere fatto quel sistema ho un'idea precisa, e in review sono rigido. Il codice può essere corretto e restare sbagliato lì dentro. Se una cosa deve saperla fare il CRUD, un controller scritto bene non è un compromesso accettabile.

Qualcuno lo chiamerebbe gusto. Il gusto mi serve per accorgermi che qualcosa stona, e viene dall'aver visto molti sistemi invecchiare male. Per chiudere una PR però devo saper dire quale idea del sistema sta violando. Se non ci riesco, sto solo imponendo una preferenza.

Per accorgersene il diff non basta. Bisogna ricordarsi com'è fatto il resto, e ogni tanto fermarsi a rileggerlo per controllare che le parti stiano ancora insieme. Questo lavoro o lo fai bene o non lo hai fatto.

Quella notte i test passavano in entrambe le versioni. Solo una era giusta per quel sistema.
