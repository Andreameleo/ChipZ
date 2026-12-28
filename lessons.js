/* ---------- lezioni: [titolo, sottotitolo, pagine, quiz [domanda, risposte (prima = giusta), spiegazione]] ---------- */
const MOD=[
['Posizione',{
pos1:['Perché la posizione vale soldi','Agire per ultimi dopo il flop',[
`<p>Chi parla per ultimo <b>decide sapendo cosa hanno fatto gli altri</b>. Può prendere una carta gratis, controllare la grandezza del piatto e bluffare quando vede debolezza.</p><p>Al bottone (BTN) sei ultimo su flop, turn e river: è il posto in cui si vince di più sul lungo periodo.</p>`,
`<p>In un tavolo da sei l'ordine preflop è UTG, MP, CO, BTN, SB, BB. Dopo il flop parla per primo lo SB, poi il BB, e il bottone chiude.</p><p>Da UTG hai cinque giocatori ancora da sentire: la probabilità che qualcuno abbia una mano forte è molto più alta che dal bottone, dove ne restano due.</p>`,
`<p>Il concetto chiave è <b>realizzare la propria equity</b>. Con [9h 8h] in posizione scegli tu quando vedere una carta gratis e quando puntare; fuori posizione sei costretto a passare più spesso e realizzi meno.</p>`],
[['Dopo il flop, chi agisce per ultimo se è ancora in mano?',['Il bottone','Il grande buio','Il cutoff'],'Il BTN chiude ogni giro dal flop in poi.'],
['Perché da UTG si gioca più stretto?',['Restano più avversari da sentire','Si paga di più per entrare','Si vedono meno carte comuni'],'Con cinque giocatori dietro è più facile incontrare una mano forte, e spesso giocherai fuori posizione.'],
['Hai [9h 8h]. Dove realizzi meglio la tua equity?',['Al bottone','Nel piccolo buio','Da UTG'],'In posizione vedi più carte gratis e bluffi con più informazioni.'],
['Il SB paga già mezzo buio. È una buona posizione?',['No, parla per primo dopo il flop','Sì, perché paga meno','Sì, perché parla per ultimo'],'Lo sconto non compensa il fatto di giocare ogni giro senza informazioni.']]],
pos2:['Range di apertura','Quali mani aprire da ogni posto',[
`<p>Non pensare a una mano sola, ma a un <b>range</b>: l'insieme di mani con cui faresti la stessa azione.</p><p>Quando nessuno è entrato, <b>apri con un raise o passa</b>. Una misura tipica è 2,5 bui; dal vivo tra amici spesso serve salire a 3–4.</p>`,
`<p>Con range semplificati per sei giocatori si apre circa il ${pct(OPEN.UTG)}% da UTG, il ${pct(OPEN.CO)}% dal CO e il ${pct(OPEN.BTN)}% dal BTN. Ecco il CO (in giallo le coppie):</p>${grid(OPEN.CO)}<p class="soft">Sopra la diagonale le mani dello stesso seme (s), sotto quelle di semi diversi (o).</p>`,
`<p>Il <b>limp</b> (entrare chiamando il buio) rinuncia a vincere subito il piatto. Se qualcuno ha già limpato, rilancia le mani forti a circa 3 bui più uno per ogni limper.</p>`],
[['Tutti passano fino a te sul BTN con [Kd 9s]. Cosa fai?',['Apri con un raise','Passi','Fai limp'],'K9o rientra nel range di apertura del bottone: davanti hai solo i due bui.'],
['Sei UTG con [Kd 9s]. Cosa fai?',['Passi','Apri con un raise','Fai limp'],'Da UTG K9o è spesso dominata da AK, KQ, KJ e KT.'],
['Che cos\'è un range?',['Tutte le mani con cui giochi allo stesso modo','La misura della puntata','Il numero di carte che ti migliorano'],'Ragionare per range evita di indovinare una singola mano.'],
['Due giocatori hanno limpato e hai [Ac Kc]. Misura tipica del raise?',['Circa 5 bui','2 bui','Un solo buio'],'3 bui più uno per ciascun limper: 5.']]],
pos3:['3-bet e difesa dei bui','Rispondere a un raise',[
`<p>La <b>3-bet</b> è il controrilancio preflop. Si fa per valore (QQ+, AK) e, ogni tanto, come semibluff con mani come [Ah 5h], che bloccano gli assi e possono fare colore.</p><p>Misura: circa <b>3 volte</b> l'apertura in posizione, circa <b>4 volte</b> fuori posizione.</p>`,
`<p>Dal grande buio hai uno sconto. Se il BTN apre a 2,5 e lo SB passa, devi mettere 1,5 per un piatto di 4: ti serve 1,5 / 5,5 = <b>27%</b> di equity.</p><p>Per questo il BB difende molte mani, anche se giocherà fuori posizione e non realizzerà tutta la sua equity.</p>`,
`<p>Attento alle mani <b>dominate</b>. Se un giocatore serrato apre da UTG, [Ad Tc] sembra bella, ma contro AK, AQ e AJ sei intorno al 25–30%.</p>`],
[['Il BTN apre a 2,5 bui, lo SB passa. Che equity serve al BB per il call?',['27%','38%','50%'],'1,5 da pagare diviso 5,5 di piatto finale.'],
['Apertura a 3 bui e tu sei fuori posizione. Una 3-bet tipica è…',['12 bui','6 bui','25 bui'],'Fuori posizione si usa circa 4 volte l\'apertura.'],
['Perché A5 dello stesso seme è un buon semibluff in 3-bet?',['Blocca gli assi e può fare colore o scala','Batte quasi sempre AK','Vince contro tutte le coppie'],'Avere un asso in mano riduce le combinazioni di AA e AK avversarie.'],
['UTG molto serrato apre, tu hai [Ad Tc] in MP. Meglio…',['Passare','Chiamare sempre','Andare all-in'],'ATo è spesso dominata dal suo range.']]]}],
['Matematica del poker',{
mat1:['Outs e regola del 2 e del 4','Stimare quanto spesso migliori',[
`<p>Gli <b>outs</b> sono le carte che ti danno la mano vincente.</p><p>Progetto di colore: 9. Scala bilaterale: 8. Incastro: 4. Due overcard: fino a 6. Colore più bilaterale: 15.</p>`,
`<p><b>Regola del 2 e del 4.</b> Moltiplica gli outs per 4 se al flop vedrai sia turn sia river, per 2 se vedrai una sola carta.</p><p>Con 9 outs: circa 36% in due carte (reale 35%), circa 18% in una (reale 19–20%).</p><p>Usa il ×4 solo se non dovrai pagare un'altra puntata al turn, per esempio in un all-in.</p>`,
`<p><b>Outs sporchi.</b> Con [Jh Th] su [9h 8c 2c] ogni regina e ogni 7 chiudono la scala. Però [Qc] e [7c] portano il terzo fiori e possono dare colore a un altro: contale meno.</p>`],
[['Progetto di colore al flop, all-in: quante volte chiudi?',['Circa 35%','Circa 19%','Circa 50%'],'9 outs × 4 = 36, molto vicino al 35% reale.'],
['Quanti outs ha una scala a incastro?',['4','8','6'],'Solo un valore la chiude, e ce ne sono quattro carte.'],
['Colore più scala bilaterale: quanti outs?',['15','17','12'],'9 + 8 meno le 2 carte contate due volte.'],
['Al turn hai 8 outs. Probabilità al river?',['Circa 17%','Circa 32%','Circa 8%'],'Una sola carta: 8 × 2 = 16, valore reale circa 17–18%.']]],
mat2:['Pot odds','Il prezzo del tuo call',[
`<p>Le pot odds dicono quanta equity ti serve per pagare in pari:</p><p class="box"><b>da pagare ÷ (piatto + puntata + da pagare)</b></p><p>Piatto 100, puntata 50: paghi 50 per un totale di 200, quindi serve il 25%.</p>`,
`<p>Vale la pena memorizzarne quattro:</p><p>⅓ di piatto → 20%<br>½ piatto → 25%<br>⅔ di piatto → 29%<br>Piatto intero → 33%</p>`,
`<p>Confronta sempre prezzo ed equity. Al turn hai colore (circa 19,6%) e ti puntano metà piatto (25%): da sole le pot odds dicono <b>fold</b>. Se la puntata è un quinto del piatto (14%), è <b>call</b>.</p>`],
[['Piatto 60, puntata 30. Equity necessaria?',['25%','33%','50%'],'30 / (60 + 30 + 30) = 25%.'],
['Puntata pari al piatto. Equity necessaria?',['33%','50%','25%'],'1 / 3 del piatto finale.'],
['Turn, 9 outs, all-in avversario di metà piatto. Con i soli pot odds?',['Fold','Call','Raise'],'Hai circa il 20% e ti serve il 25%.'],
['Piatto 90, puntata 30. Equity necessaria?',['20%','25%','33%'],'30 / 150 = 20%.']]],
mat3:['Implied odds','I soldi che vincerai dopo',[
`<p>Le <b>implied odds</b> aggiungono al conto ciò che prevedi di vincere nei giri successivi quando chiudi.</p><p>Esempio: piatto 100, puntata 50 al turn, tu hai 9 outs. Per essere in pari devi vincere in tutto circa 205. Nel piatto ce ne sono già 150: te ne servono <b>circa 55 in più al river</b>.</p>`,
`<p>Sono alte quando gli stack sono profondi, il tuo progetto è nascosto e l'avversario fatica a passare. Sono nulle se qualcuno è già all-in.</p><p>Con una coppia bassa fai tris al flop circa <b>1 volta su 8,5</b> (12%): conviene solo se puoi vincere molto, a grandi linee 15 volte il call o più.</p>`,
`<p><b>Reverse implied odds:</b> perdi di più anche quando migliori. [6h 5h] su [Kh Qh 2c] può chiudere colore e pagare un colore più alto.</p>`],
[['Con quale mano le implied odds sono migliori?',['Coppia di 4 con stack profondi','Coppia di 4 con avversario quasi all-in','AT contro un range serrato'],'Il set è nascosto e può vincere uno stack intero.'],
['Quanto spesso una coppia in mano fa almeno tris al flop?',['Circa 12%','Circa 25%','Circa 4%'],'Circa una volta su 8,5.'],
['L\'avversario è all-in al turn. Le tue implied odds sono…',['Zero','Doppie','Uguali alle pot odds'],'Non può mettere altri soldi, contano solo le pot odds.'],
['Chi soffre di più le reverse implied odds?',['Un colore basso','Il colore all\'asso','Un set nascosto'],'Quando chiudi, un colore più alto può costarti molto.']]],
mat4:['Equity e valore atteso','Quanto rende una scelta',[
`<p>L'<b>equity</b> è la tua quota del piatto se si arrivasse allo showdown. Riferimenti preflop:</p><p>AA contro KK: circa 82%<br>QQ contro AK: circa 55%<br>AK contro AQ: circa 73%<br>Coppia contro due carte più basse: circa 80–85%</p>`,
`<p>Il <b>valore atteso (EV)</b> è il guadagno medio:</p><p class="box"><b>EV = vinci% × quanto vinci − perdi% × quanto perdi</b></p><p>Piatto 100, puntata 50, equity 30%: 0,30 × 150 − 0,70 × 50 = <b>+10</b>. Il call è giusto anche se perdi 7 volte su 10.</p>`,
`<p>Giudica la decisione, non il risultato. AA perde contro KK quasi una volta su cinque: non era un errore.</p><p>La <b>fold equity</b> aggiunge valore a chi punta: puoi vincere anche facendo passare l'altro.</p>`],
[['Piatto 100, puntata 100, la tua equity è 40%. EV del call?',['+20','−20','0'],'0,40 × 200 − 0,60 × 100 = 80 − 60.'],
['QQ contro AK è…',['Quasi testa o croce, meglio QQ','80% per QQ','60% per AK'],'QQ è avanti di poco, circa 54–57%.'],
['Hai pagato con EV positivo e hai perso. Hai sbagliato?',['No','Sì','Solo se era un all-in'],'Sul lungo periodo quella scelta fa guadagnare.'],
['Chi può sfruttare la fold equity?',['Chi punta o rilancia','Chi fa call','Chi fa check'],'Con un call non puoi far passare nessuno.']]],
mat5:['Combinazioni e blocker','Contare le mani avversarie',[
`<p>Ogni coppia ha <b>6</b> combinazioni, ogni mano suited <b>4</b>, ogni mano offsuit <b>12</b>. Quindi AK vale 16 combinazioni, AA solo 6.</p>`,
`<p>Le carte che vedi tolgono combinazioni. Con un asso sul board, AA scende da 6 a <b>3</b> e AK da 16 a <b>12</b>.</p>`,
`<p>Un <b>blocker</b> è una carta tua che rende meno probabili certe mani avversarie. Con tre cuori sul board, avere [Ah] significa che nessuno ha il colore massimo: un buon candidato per bluffare.</p>`],
[['Quante combinazioni ha AK, in totale?',['16','12','6'],'4 suited più 12 offsuit.'],
['Sul board c\'è un re. Quante combinazioni di KK restano?',['3','6','1'],'Con tre re rimasti si formano 3 coppie.'],
['Hai un asso in mano. Quante combinazioni di AA può avere l\'altro?',['3','6','4'],'Restano tre assi.'],
['Tre cuori sul board: quale carta è il miglior blocker per bluffare?',['A di cuori','A di picche','2 di cuori'],'Impedisce all\'avversario di avere il colore più alto.']]]}],
['Gioco dopo il flop',{
pf1:['Leggere il board','Asciutto, bagnato, dinamico',[
`<p><b>Asciutto:</b> [Ks 7d 2c]. Quasi nessun progetto, chi è avanti di solito ci resta.</p><p><b>Bagnato:</b> [Jh Th 8c]. Scale e colori ovunque, le mani cambiano valore a ogni carta.</p>`,
`<p><b>Vantaggio di range.</b> Un board con carte alte, come [Ad Kc 4s], favorisce chi ha rilanciato preflop: ha più AK, AA e KK. Un board come [7h 6h 5c] aiuta di più chi ha difeso dal BB.</p>`,
`<p>Con top pair su un board bagnato punta più forte, per far pagare i progetti. Su uno asciutto basta una puntata piccola.</p>`],
[['Quale flop è più asciutto?',['[Qs 7d 2c]','[Jh Th 9c]','[8d 7d 5s]'],'Tre semi diversi e carte scollegate.'],
['Hai aperto da CO e il BB ha chiamato. Flop [Ad Kc 4s]. Chi è favorito come range?',['Tu, che hai aperto','Il BB','Nessuno'],'Il tuo range contiene più assi forti e coppie alte.'],
['Hai [As Jd] su [Jh Th 8h]. Puntata migliore per valore?',['Grande','Piccolissima','Nessuna, mai'],'Molti progetti pagano: fai pagare loro un prezzo alto. Se però incontri un rilancio forte, rallenta.']]],
pf2:['C-bet e misure','Continuare dopo il raise',[
`<p>La <b>continuation bet</b> è la puntata al flop di chi ha rilanciato preflop. Funziona perché due carte non accoppiate mancano il flop circa 2 volte su 3.</p>`,
`<p>Board asciutto e favorevole: punta spesso, circa <b>⅓ del piatto</b>.<br>Board bagnato: punta meno spesso ma più forte, <b>⅔ o più</b>.<br>Contro tre o più avversari: punta soprattutto con mani vere.</p>`,
`<p>Prima di puntare chiediti: <b>quali mani peggiori pagano? Quali migliori passano?</b> Se la risposta è nessuna in entrambi i casi, fai check.</p>`],
[['Hai rilanciato, un solo avversario, flop [Ks 7d 2c]. C-bet tipica?',['Circa un terzo del piatto','Una volta e mezza il piatto','Mai'],'Board asciutto e a tuo favore: puntata piccola e frequente.'],
['Sei contro quattro avversari e non hai preso niente. Meglio…',['Check','C-bet automatica','All-in'],'In tanti è facile che qualcuno abbia colpito.'],
['Quando una puntata non ha scopo?',['Se pagano solo mani migliori e passano solo peggiori','Se hai un set','Se l\'avversario ha molti progetti'],'Non guadagni valore e non fai passare chi ti batte.'],
['Una mano non accoppiata manca il flop…',['Circa 2 volte su 3','Circa 1 volta su 3','Circa 9 volte su 10'],'Fa almeno una coppia circa un terzo delle volte.']]],
pf3:['Bluff, valore e MDF','Quanto devono funzionare',[
`<p>Un bluff puro è in pari quando funziona almeno:</p><p class="box"><b>puntata ÷ (piatto + puntata)</b></p><p>Mezzo piatto: 33% delle volte. Piatto intero: 50%.</p>`,
`<p>La <b>MDF</b> è quanto dovresti difendere per non farti bluffare con qualsiasi mano: piatto ÷ (piatto + puntata). Contro mezzo piatto 67%, contro il piatto 50%.</p><p>È un riferimento teorico: contro chi non bluffa mai, passa di più.</p>`,
`<p>Al river una puntata equilibrata pari al piatto contiene circa <b>2 mani di valore per ogni bluff</b>. Con mezzo piatto, 3 a 1.</p><p>I bluff migliori sono i progetti mancati con buoni blocker, non mani con un po' di valore allo showdown.</p>`],
[['Bluffi 50 in un piatto da 100. Quanto spesso devono passare?',['33%','50%','25%'],'50 / 150.'],
['Contro una puntata pari al piatto, la MDF è…',['50%','67%','33%'],'100 / 200.'],
['Un amico chiama sempre. Cosa cambi?',['Bluffi meno, punti di più per valore','Bluffi di più','Fai solo check'],'Contro chi non passa la fold equity è quasi zero.'],
['Bilanciamento teorico al river puntando il piatto?',['2 valore ogni bluff','1 valore ogni bluff','5 valore ogni bluff'],'L\'avversario ha pot odds del 33%: con un terzo di bluff è indifferente.']]],
pf4:['SPR','Quanto sei legato al piatto',[
`<p><b>SPR = stack effettivo ÷ piatto al flop.</b> Lo stack effettivo è il più piccolo tra i due.</p><p>Stack 90, piatto 30: SPR 3.</p>`,
`<p>SPR sotto 3: con top pair di solito sei disposto a mettere tutto.<br>Tra 3 e 6: serve una top pair forte o meglio.<br>Sopra 10: una coppia sola raramente vale tutto lo stack, mentre set e progetti forti acquistano valore.</p>`,
`<p>Lo decidi già preflop: rilanci e 3-bet abbassano lo SPR e favoriscono coppie alte e AK. Piatti piccoli e stack profondi favoriscono coppie basse e carte collegate suited.</p>`],
[['Tu hai 200, l\'avversario 60, piatto 20. SPR?',['3','10','13'],'Conta lo stack effettivo: 60 / 20.'],
['SPR 15 e hai top pair. Mettere tutto è di solito…',['Rischioso','Automatico','Obbligatorio'],'Con stack così profondi chi paga tutto ha spesso di meglio.'],
['Quale mano ama uno SPR basso?',['[Ac Ks]','[4c 4d]','[7h 6h]'],'AK vuole colpire una coppia forte e giocarsi tutto.']]]}],
['Amici, tornei e cash',{
fm1:['Tornei: stack e push/fold','Quando restano pochi bui',[
`<p>Nei tornei ragiona in <b>grandi bui (BB)</b>, non in fiches.</p><p>Oltre 40 BB: gioco completo.<br>20–40: meno call speculativi.<br>12–20: controrilanci all-in.<br>Sotto 10–12: soprattutto <b>all-in o fold</b>.</p>`,
`<p>Con 10 BB un raise normale ti impegna quasi tutto e lascia agli altri la scelta. L'all-in massimizza la fold equity.</p><p>Range indicativo di all-in dal BTN con 10 BB (${pct(PUSH.BTN)}% delle mani):</p>${grid(PUSH.BTN)}`,
`<p>Non aspettare di avere 3 BB: a quel punto ti chiamano con tutto. Le <b>ante</b> aumentano il piatto e rendono giusto spingere ancora più largo.</p>`],
[['Hai 9 BB sul BTN, tutti passano, hai [Ah 4c]. Cosa fai?',['All-in','Raise a 2 BB','Limp'],'Un asso dal bottone con meno di 10 BB è un all-in chiaro.'],
['Hai 12.000 fiches, bui 500/1.000. Quanti BB hai?',['12','24','8'],'12.000 / 1.000.'],
['Con le ante in gioco, il tuo range di all-in…',['Si allarga','Si stringe','Non cambia'],'C\'è più da vincere subito.'],
['Perché non aspettare 3 BB?',['Perdi la fold equity','Il regolamento lo vieta','Vinci meno fiches con AA'],'Chiamarti costa troppo poco.']]],
fm2:['Tornei: ICM e bolla','Le fiches non sono soldi',[
`<p>In un torneo non puoi convertire le fiches in denaro. L'<b>ICM</b> stima quanto vale il tuo stack in premi.</p><p>Restano in tre, premi 50/30/20, stack 5.000, 3.000 e 2.000. Il primo ha il 50% delle fiches ma solo circa il <b>38%</b> dei premi.</p>`,
`<p>Conseguenza: le fiches che perdi valgono più di quelle che vinci. Vicino alla <b>bolla</b> serve più equity per chiamare un all-in di quanto dicano le pot odds.</p>`,
`<p>Stack grande: metti pressione agli stack medi. Stack medio: evita scontri con chi può eliminarti. Stack corto: scegli il momento prima che i bui ti consumino.</p>`],
[['Sei stack medio in bolla e lo stack più grande va all-in. Rispetto al cash…',['Chiami più stretto','Chiami più largo','Chiami uguale'],'Essere eliminato ora costa più di quanto valga raddoppiare.'],
['Chi può aggredire di più in bolla?',['Lo stack più grande','Lo stack medio','Tutti allo stesso modo'],'Può eliminare gli altri senza rischiare il torneo.'],
['Con metà delle fiches in tre e premi 50/30/20 hai…',['Meno del 50% dei premi','Il 50% dei premi','Più del 50% dei premi'],'Il primo posto paga solo metà del totale: circa 38%.']]],
fm3:['Cash game','Stack profondi e disciplina',[
`<p>Nel cash le fiches sono soldi e i bui non salgono. Di solito si gioca con 100 BB: contano di più implied odds, posizione e gioco al river.</p>`,
`<p>Il <b>rake</b> è la trattenuta della sala. Colpisce soprattutto i piatti piccoli: un motivo in più per evitare call marginali preflop, specie dallo SB.</p>`,
`<p><b>Bankroll:</b> una regola diffusa è avere 20–30 buy-in per il cash e 50–100 per i tornei, sempre con soldi che puoi permetterti di perdere. La varianza è reale anche se giochi bene.</p><p>Fissa un limite prima di sederti e alzati se stai giocando per recuperare.</p>`],
[['Differenza chiave tra cash e torneo?',['Nel cash i bui non salgono e le fiches sono soldi','Nel cash non si bluffa','Nel cash si gioca solo con AA'],'Per questo nel cash non si applica l\'ICM.'],
['Il rake rende peggiori soprattutto…',['I call marginali in piatti piccoli','Gli all-in con AA','I fold preflop'],'Riduce un guadagno già minimo.'],
['Stai perdendo e vuoi alzare la posta per recuperare. Meglio…',['Fermarti','Raddoppiare i bui','Giocare più mani'],'È il segnale classico del tilt.']]],
fm4:['Serate tra amici','Adattarsi a chi chiama sempre',[
`<p>In casa si vedono molti limp, tanti giocatori al flop e pochi fold. La strategia che rende è semplice: <b>punta forte con le mani buone, bluffa poco</b>.</p>`,
`<p>In un piatto a cinque anche AA scende intorno al 55% contro mani casuali. Rilancia di più preflop per restare contro uno o due avversari.</p><p>Contro tante persone salgono di valore coppie, assi suited e carte collegate suited; scendono mani come [Kd Tc].</p>`,
`<p>Osserva gli amici per tipo. <b>Chi chiama sempre:</b> niente bluff. <b>Chi gioca pochissimo:</b> ruba i suoi bui, passa quando rilancia. <b>Chi rilancia sempre:</b> fagli puntare le tue mani forti.</p>`],
[['Un amico chiama tutto. Con top pair e buon kicker…',['Punti per valore','Fai sempre check','Bluffi al river'],'Ti pagherà con mani peggiori.'],
['Quattro limp e hai [Qs Qd]. Meglio…',['Rilanciare forte','Limpare anche tu','Passare'],'QQ vuole pochi avversari.'],
['Il giocatore più prudente rilancia al turn. Hai top pair.',['Spesso è fold','Sempre all-in','Sempre raise'],'Il suo range di rilancio è quasi solo mani molto forti.'],
['Cosa sale di valore in piatti con tanti giocatori?',['Assi suited e coppie basse','K10 offsuit','I bluff puri'],'Possono fare mani molto forti e incassare da più persone.']]]}]];

MOD.push(['Altre',{
ps0:['I posti al tavolo','UTG, MP, CO, BTN, SB, BB: cosa significano',[
`<p>Ogni posto prende il nome dalla distanza dal <b>bottone</b>, il segnaposto del mazziere. I numeri dicono in che ordine si parla <b>prima del flop</b>.</p>${tav(i=>[SEATS[i],(i+1)+'°',i===3?'d':''],'Prima<br>del flop')}<p>A ogni mano il bottone si sposta di un posto in senso orario: a turno li occupi tutti.</p>`,
`<p><b>SB, piccolo buio</b> (small blind): mette mezza puntata obbligatoria. Dal flop in poi parla per primo: è il posto più scomodo.</p><p><b>BB, grande buio</b> (big blind): mette la puntata obbligatoria intera. Prima del flop parla per ultimo.</p><p><b>UTG</b> (under the gun, "sotto tiro"): il primo a parlare. Ha cinque avversari dietro e gioca poche mani.</p>`,
`<p><b>MP, posizione centrale</b> (middle position): un po' più libero di UTG.</p><p><b>CO, cutoff</b>: il posto subito prima del bottone, il secondo migliore. Se il bottone passa, dal flop in poi parli tu per ultimo.</p><p><b>BTN, bottone</b> (button): il mazziere. È il posto migliore.</p>`,
`<p><b>Dal flop in poi l'ordine cambia:</b> parte lo SB e il bottone chiude. Chi ha passato viene saltato.</p>${tav(i=>[SEATS[i],[3,4,5,6,1,2][i]+'°',i===3?'d':''],'Dal flop<br>in poi')}<p>Avere <b>posizione</b> su qualcuno significa parlare dopo di lui in questi giri.</p>`],
[['Dove siede il cutoff?',['Subito prima del bottone','Subito dopo il bottone','Di fronte al bottone'],'Il CO è il posto alla destra del bottone e parla appena prima di lui.'],
['Chi parla per primo prima del flop, in sei?',['UTG','SB','BTN'],'I bui hanno già puntato, quindi si parte da chi siede dopo il BB.'],
['Dal flop in poi siete rimasti CO e BB. Chi parla per ultimo?',['CO','BB','Chi ha più fiches'],'L\'ordine è SB, BB, UTG, MP, CO, BTN: il CO ha posizione sul BB.'],
['Ora sei il bottone. Nella prossima mano sarai…',['CO','SB','UTG'],'Il bottone passa al giocatore dopo di te, quindi tu ti trovi subito prima: cutoff.'],
['Quale posto parla per ultimo dal flop in poi?',['BTN','BB','SB'],'Per questo il bottone è il posto più redditizio.']]],
ba1:['Combinazioni e kicker','Ripasso veloce dello showdown',[
`<p>Vince la migliore mano di <b>cinque carte</b> tra le tue due e le cinque comuni. In ordine: scala colore, poker, full, colore, scala, tris, doppia coppia, coppia, carta alta.</p><p>Il colore batte la scala, il full batte il colore.</p>`,
`<p>A parità di coppia decide il <b>kicker</b>. Su [As 9d 6c 4h 2s], [Ah Kd] batte [Ac Qd]: stessa coppia d'assi, ma il re è più alto della donna.</p>`,
`<p>Se le cinque carte migliori sono uguali per tutti, il piatto si divide. Con [Ts Jd Qh Kc As] sul board hanno tutti la stessa scala.</p>`],
[['Cosa batte un full?',['Poker','Colore','Scala'],'Solo poker e scala colore battono il full.'],
['Board [As 9d 6c 4h 2s]. Tu [Ah Td], lui [Ac 8d]. Chi vince?',['Tu','Lui','Piatto diviso'],'Coppia d\'assi per entrambi: il tuo 10 è un kicker più alto del suo 8.'],
['Quante carte formano la mano finale?',['5','7','2'],'Si scelgono le migliori cinque su sette.']]],
ba2:['Le tre abitudini di chi perde','Correggerle vale più di ogni teoria',[
`<p><b>1. Troppe mani.</b> Chi gioca metà delle mani entra spesso con carte dominate. In un tavolo da sei, un gioco solido ne gioca circa una su quattro o cinque.</p>`,
`<p><b>2. Chiamare sempre.</b> Un call vince solo allo showdown. Puntando vinci in due modi: hai la mano migliore, oppure passano.</p>`,
`<p><b>3. Pagare per curiosità.</b> "Voglio vedere cos'ha" costa caro. Prima di ogni call chiediti: quanto pago, quanto c'è nel piatto, quante volte vinco?</p>`],
[['Perché puntare è spesso meglio che chiamare?',['Puoi vincere anche se passano tutti','Costa sempre meno','Mostra che hai una mano forte'],'Chi punta ha due modi per vincere, chi chiama uno solo.'],
['In un tavolo da sei, quante mani gioca circa un giocatore solido?',['Una su quattro o cinque','Due su tre','Una su venti'],'Di più è troppo largo, molto di meno si fa mangiare dai bui.'],
['Prima di un call al river conta soprattutto…',['Prezzo e probabilità di vincere','Quanto hai già messo','La voglia di vedere le carte'],'I soldi già nel piatto non sono più tuoi: non contano nella scelta.']]],
tr1:['Turn e river','I giri in cui si decide il piatto',[
`<p>Al turn restano poche carte: i progetti valgono circa la metà. Prima di puntare di nuovo chiediti se la carta <b>aiuta il tuo range o il suo</b>.</p>`,
`<p>Buone carte per una seconda puntata: quelle alte che stanno più nel tuo range, e quelle che ti danno nuovi outs. Cattive: quelle che chiudono i progetti di chi ha chiamato.</p>`,
`<p>Al river non c'è più nulla da proteggere. Punti <b>per valore</b> se quando ti chiamano vinci più della metà delle volte, oppure <b>in bluff</b> se passano mani migliori. Le mani medie fanno check.</p>`],
[['River, sei ultimo. Quando una puntata per valore ha senso?',['Se vinci oltre metà delle volte in cui ti chiamano','Se hai almeno una coppia','Se il piatto è grande'],'Conta il confronto con le mani che chiamano, non con tutte.'],
['Hai aperto da CO, il BB chiama. Flop [9s 6d 2c]. Quale turn favorisce di più te?',['Un re','Un 7','Un 8'],'Il tuo range ha più re; 7 e 8 si legano meglio alle carte del BB.'],
['River, hai seconda coppia e lui fa check. Spesso conviene…',['Check','Puntare forte','Andare all-in'],'Una puntata grossa fa passare le peggiori e pagare le migliori.']]],
rg1:['Leggere il range avversario','Restringere a ogni azione',[
`<p>Parti dal range preflop e togli mani a ogni azione. Esempio: BB che chiama il BTN ha circa il ${pct(VS.BTN.BB[1])}% delle mani, ma quasi mai AA o KK, perché avrebbe rilanciato.</p>`,
`<p>Conta le combinazioni. Su [Kh 7d 2c], un avversario serrato può avere 77 e 22 (3 combinazioni ciascuna), KK (3) e AK (12). Quindi AK è molto più probabile di un set.</p>`,
`<p>Fatti tre domande: <b>con cosa avrebbe agito così preflop? Con cosa al flop? Cosa resta adesso?</b> Poi confronta la tua mano con ciò che resta.</p>`],
[['Su [Kh 7d 2c], quante combinazioni di 77 restano?',['3','6','1'],'Tre sette rimasti: 3 coppie possibili.'],
['Su [Kh 7d 2c] è più probabile AK o un set di 7?',['AK','Set di 7','Uguale'],'12 combinazioni contro 3.'],
['Il BB ha solo chiamato preflop. Quale mano è meno probabile?',['AA','T9 suited','55'],'Con AA di solito avrebbe fatto 3-bet.']]],
es1:['Check-raise','L\'arma di chi parla per primo',[
`<p>Fai check, l'altro punta, tu rilanci. Serve a recuperare lo svantaggio di posizione: guadagni valore e impedisci le puntate gratis.</p>`,
`<p>Range equilibrato: mani molto forti (set, doppie coppie) più <b>progetti forti</b> come [9h 8h] su [Th 7h 2c]. Misura tipica: circa 3 volte la puntata.</p>`,
`<p>Funziona meglio sui board medi e bassi, che aiutano chi ha difeso dal BB. Contro chi chiama sempre, usalo solo per valore.</p>`],
[['Sei BB, flop [Th 7h 2c]. Quale mano è il miglior check-raise in semibluff?',['[9h 8h]','[Kd 2s]','[Ac Jd]'],'Scala bilaterale più colore: 15 outs.'],
['L\'avversario punta 4 BB. Un check-raise tipico è…',['12 BB','8 BB','40 BB'],'Circa tre volte la puntata.'],
['Contro chi passa di rado fai check-raise…',['Solo per valore','Soprattutto in bluff','Mai'],'Senza fold equity il bluff perde senso.']]],
es2:['Polarizzazione e overbet','Puntare più del piatto',[
`<p>Un range è <b>polarizzato</b> se contiene mani fortissime e bluff, senza mani medie. È <b>lineare</b> se contiene semplicemente le migliori.</p><p>Range polarizzato, puntata grande. Range lineare, puntata piccola.</p>`,
`<p>L'<b>overbet</b> supera il piatto. Con 1,5 volte il piatto, chi chiama ha bisogno del 37,5% di equity: puoi quindi avere fino a 3 bluff ogni 5 mani di valore.</p>`,
`<p>Usala quando tu puoi avere le mani massime e l'altro no: per esempio il suo range è fatto di coppie medie, perché con le forti avrebbe rilanciato prima.</p>`],
[['Un range polarizzato contiene…',['Mani fortissime e bluff','Solo mani medie','Tutte le coppie'],'Le mani medie preferiscono arrivare allo showdown a poco prezzo.'],
['Overbet di 1,5 volte il piatto: equity richiesta per il call?',['37,5%','50%','60%'],'1,5 / (1 + 1,5 + 1,5).'],
['Quando è adatta un\'overbet?',['Tu puoi avere le mani massime, lui no','Lui ha appena rilanciato forte','Hai sempre una coppia media'],'Si chiama vantaggio di nuts.']]],
es3:['Sfruttare i tipi di giocatore','Dalla teoria al tavolo vero',[
`<p><b>Chi chiama sempre:</b> punta per valore anche con top pair, misure grandi, quasi zero bluff.</p><p><b>Il prudente:</b> ruba i bui, continua a puntare finché passa, fermati quando rilancia.</p>`,
`<p><b>L'aggressivo:</b> allarga i call con mani medie, lascialo bluffare, rilancia più largo per valore. Non cercare di bluffarlo fuori da ogni piatto.</p>`,
`<p>Ogni adattamento ti espone. Se passi sempre contro il prudente e lui se ne accorge, può bluffarti. Parti dal gioco solido e <b>devia quando hai prove</b>, non dopo una sola mano.</p>`],
[['Il prudente rilancia il tuo turn. Hai top pair. Di solito…',['Passi','Vai all-in','Rilanci ancora'],'I suoi rilanci sono quasi tutti mani migliori.'],
['Contro l\'aggressivo, con una coppia media al river…',['Chiami più spesso','Passi sempre','Bluffi'],'Nel suo range ci sono molti bluff.'],
['Quando cambi strategia rispetto alla base?',['Dopo più mani che confermano una tendenza','Dopo una mano persa','Mai'],'Una mano sola non è una prova.']]],
es4:['Piatti con 3-bet e 4-bet','SPR basso, scelte rapide',[
`<p>Con 100 BB, dopo apertura a 2,5 e 3-bet a 9, il piatto è circa 19–20 BB e restano 91: SPR intorno a <b>4,5–5</b>. Dopo una 4-bet scende sotto 2.</p>`,
`<p>Chi ha fatto 3-bet ha più overpair e AK, quindi può puntare spesso e piccolo (circa ⅓) sui board alti e asciutti.</p>`,
`<p>Con SPR 2 o meno, overpair e top pair forte sono pronte a mettere tutto. Le mani speculative perdono valore: non c'è abbastanza stack da vincere.</p>`],
[['Piatto 20 BB, stack 90 BB. SPR?',['4,5','9','2'],'90 / 20.'],
['In un piatto con 4-bet hai [Qs Qd] su [9h 5c 2d]. Con SPR circa 1,8…',['Sei pronto a mettere tutto','Passi alla prima puntata','Fai solo check fino al river'],'Overpair con SPR così basso è una mano da stack.'],
['Quale mano perde più valore in un piatto con 3-bet?',['33','AK','QQ'],'Il set arriva 1 volta su 8,5 e gli stack non bastano a ripagare.']]],
es5:['Bluff catcher al river','Chiamare con una mano che batte solo i bluff',[
`<p>Un <b>bluff catcher</b> perde contro ogni mano di valore e batte ogni bluff. La sua forza assoluta conta poco: contano prezzo e quantità di bluff avversari.</p>`,
`<p>Piatto 100, puntata 75: serve il 30%. Chiami se pensi che almeno 3 volte su 10 stia bluffando. Conta i progetti mancati che può avere.</p>`,
`<p>Scegli quali mani usare con i <b>blocker</b>: meglio carte che riducono le sue mani di valore e non i suoi bluff. Se il colore è mancato, avere una carta di quel seme è un difetto: toglie bluff.</p>`],
[['Piatto 100, puntata 75. Che frequenza di bluff rende pari il call?',['30%','43%','75%'],'75 / 250.'],
['Il progetto di cuori è mancato. Per chiamare preferisci…',['Non avere cuori','Avere due cuori','È indifferente'],'Se i cuori li hai tu, lui ha meno progetti mancati con cui bluffare.'],
['Il prudente punta forte al river. Con un bluff catcher…',['Passi','Chiami','Rilanci'],'I suoi bluff sono troppo pochi.']]],
es6:['Studio e varianza','Come si migliora davvero',[
`<p>Anche chi vince perde a lungo. Nel cash la deviazione tipica è circa 90 BB ogni 100 mani: in 10.000 mani significa <b>±900 BB</b>. Un vincente da 5 BB/100 ne attende 500: può ancora chiudere in rosso.</p>`,
`<p>Per questo il risultato di una serata dice poco. Guarda la <b>qualità delle decisioni</b>: errori ricorrenti, non mani sfortunate.</p>`,
`<p>Ciclo di studio: gioca con attenzione, segna le mani dubbie, rivedile a freddo, trova un solo errore ricorrente, allenalo per una settimana. Poi passa al successivo.</p><p>Se senti rabbia o fretta di recuperare, fermati: è la scelta con più valore atteso.</p>`],
[['Dopo 10.000 mani in rosso, un buon giocatore…',['Può essere solo sfortunato','Ha per forza smesso di giocare bene','Deve alzare la posta'],'La varianza su quel campione è ancora più grande del guadagno atteso.'],
['Il modo più efficace di studiare è…',['Un errore ricorrente alla volta','Tutto insieme','Guardare solo i piatti vinti'],'La pratica mirata fissa le correzioni.'],
['Cosa giudichi in una mano?',['La decisione con le informazioni che avevi','Le carte uscite al river','Quanto hai vinto'],'Il risultato singolo è rumore.']]]
}]);
const LES={};MOD.forEach(([,l])=>Object.assign(LES,l));
/* ---------- programma: lezioni, esercizi [id, prove, precisione minima], mani, voto del coach ---------- */
const LV=[
{n:'Principiante',g:'Giocare poche mani, bene, e capire chi vince.',les:['ps0','ba1','ba2','pos1','pos2','fm4'],dr:[['ps',15,80],['wi',15,80],['op',20,70]],hands:30,acc:0},
{n:'Intermedio',g:'Fare i conti: outs, prezzo e misure giuste.',les:['mat1','mat2','mat3','pf1','pf2','fm3'],dr:[['po',20,75],['ou',20,65],['cf',20,75]],hands:100,acc:60},
{n:'Avanzato',g:'Ragionare per range, dentro e fuori posizione.',les:['pos3','mat4','mat5','pf3','pf4','tr1','rg1','fm1'],dr:[['vs',30,70],['v3',20,65],['co',20,70],['bl',20,70],['pf',30,65]],hands:250,acc:70},
{n:'Esperto',g:'Adattarsi agli avversari, ai tornei e ai river difficili.',les:['es1','es2','es3','es4','es5','fm2','es6'],dr:[['pu',30,80],['eq',20,60],['rr',20,60],['pf',80,75]],hands:500,acc:80,tour:1}];
const IDS=LV.flatMap(l=>l.les);
const GLO={'3-bet':'Il controrilancio preflop dopo un raise. Il rilancio successivo è la 4-bet.','Bluff catcher':'Mano che batte solo i bluff.','Check-raise':'Fare check e poi rilanciare la puntata avversaria.','Overbet':'Puntata più grande del piatto.','Polarizzato':'Range fatto di mani fortissime e bluff, senza mani medie.','Ante':'Quota fissa messa nel piatto prima di ricevere le carte, tipica dei tornei.','BB / SB':'Grande buio e piccolo buio. BB è anche l\'unità con cui si misurano stack e puntate.','Blocker':'Carta in mano tua che riduce le combinazioni forti dell\'avversario.','Bolla':'Fase di un torneo in cui manca poco ai premi.','BTN':'Il bottone: agisce per ultimo dal flop in poi.','C-bet':'Continuation bet: puntata al flop di chi ha rilanciato preflop.','CO':'Cutoff, il posto a destra del bottone.','Equity':'La tua quota media del piatto se si va allo showdown.','EV':'Valore atteso: guadagno o perdita media di una scelta.','Fold equity':'Valore che guadagni perché l\'altro può passare.','ICM':'Modello che converte le fiches di un torneo in quota di premi.','Implied odds':'Pot odds che contano anche ciò che vincerai nei giri successivi.','Kicker':'La carta che decide tra due mani uguali.','Limp':'Entrare chiamando solo il grande buio.','MDF':'Frequenza minima di difesa contro una puntata.','MP':'Middle position: posizione centrale, tra UTG e il cutoff.','Offsuit / suited':'Carte di semi diversi / dello stesso seme.','Outs':'Carte che ti danno la mano vincente.','Overcard':'Carta più alta di tutte quelle sul board.','Pot odds':'Rapporto tra quanto paghi e il piatto finale.','Rake':'Trattenuta della sala sul piatto.','Range':'Insieme di mani possibili in una situazione.','Semibluff':'Puntata con una mano non fatta che può ancora migliorare.','Set':'Tris fatto con una coppia in mano.','SPR':'Stack effettivo diviso piatto al flop.','Tilt':'Giocare male per rabbia o frustrazione.','UTG':'Under the gun: il primo a parlare preflop.'};

