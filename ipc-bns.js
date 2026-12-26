/* Finder for the old and new section: IPC to BNS and back. Works on the page: nothing typed is saved or sent. Needs calc.js.
   The markup is in tools/calculators.py. Used in articles/ipc-to-bns-what-has-changed.
   Source: the correspondence table of the Central Academy for Police Training, Bhopal (BPR&D), compared section by section with two
   other published tables (Taxmann, WritingLaw) in December 2026. Where they differed the bare Act decided: 388 is 308(7) and 389 is
   308(6) (the table has them the other way), 427 is 324(4) and 324(5), 143 is 189(2), 376DA is 70(2).
   Each line of IPC: old section | new section (blank when it has gone) | heading. HI: Hindi name by BNS section or sub-section. */
const IpcBns = (() => {
  const IPC = `34|3(5)|Acts done by several persons in furtherance of common intention
35|3(6)|When such an act is criminal by reason of its being done with a criminal knowledge or intention
36|3(7)|Effect caused partly by act and partly by omission
37|3(8)|Co-operation by doing one of several acts constituting an offence
38|3(9)|Persons concerned in criminal act may be guilty of different offences
39|2(33)|Voluntarily
40|2(24)|Offence
41|2(30)|Special law
42|2(18)|Local law
43|2(15)|Illegal, Legally bound to do
44|2(14)|Injury
45|2(17)|Life
46|2(6)|Death
47|2(2)|Animal
48|2(32)|Vessel
49|2(20)|Year/Month
50||Section
51|2(23)|Oath
52|2(11)|Good faith
52A|2(13)|Harbour
53|4|Punishments
54|5|Commutation of sentence of death
55|5|Commutation of sentence of imprisonment for life
55A|5|Definition of appropriate Government
57|6|Fractions of terms of punishment
60|7|Sentence may be (in certain cases of imprisonment) wholly or partly rigorous or simple
63|8(1)|Amount of fine
64|8(2)|Sentence of imprisonment for non-payment of fine
65|8(3)|Limit to imprisonment for non-payment of fine, when imprisonment and fine awardable
66|8(4)|Description of imprisonment for non-payment of fine
67|8(5)|Imprisonment for non-payment of fine when offence punishable with fine only
68|8(6)|Imprisonment to terminate on payment of fine
69|8(6)|Termination of imprisonment on payment of proportional part of fine
70|8(7)|Fine leviable within six years, or during imprisonment; death not to discharge property from liability
71|9|Limit of punishment of offence made up of several offences
72|10|Punishment of person guilty of one of several offences, the judgment stating that it is doubtful of which
73|11|Solitary confinement
74|12|Limit of solitary confinement
75|13|Enhanced punishment for certain offences under Chapter XII or Chapter XVII after previous conviction
76|14|Act done by a person bound, or by mistake of fact believing himself bound, by law
77|15|Act of Judge when acting judicially
78|16|Act done pursuant to the judgment or order of Court
79|17|Act done by a person justified, or by mistake of fact believing himself justified, by law
80|18|Accident in doing a lawful act
81|19|Act likely to cause harm, but done without criminal intent, and to prevent other harm
82|20|Act of a child under seven years of age
83|21|Act of a child above seven and under twelve of immature understanding
84|22|Act of a person of unsound mind
85|23|Act of a person incapable of judgment by reason of intoxication caused against his will
86|24|Offence requiring a particular intent or knowledge committed by one who is intoxicated
87|25|Act not intended and not known to be likely to cause death or grievous hurt, done by consent
88|26|Act not intended to cause death, done by consent in good faith for person's benefit
89|27|Act done in good faith for benefit of child or insane person, by or by consent of guardian
90|28|Consent known to be given under fear or misconception
91|29|Exclusion of acts which are offences independently of harm caused
92|30|Act done in good faith for benefit of a person without consent
93|31|Communication made in good faith
94|32|Act to which a person is compelled by threats
95|33|Act causing slight harm
96|34|Things done in private defence
97|35|Right of private defence of the body and of property
98|36|Right of private defence against the act of a person of unsound mind, etc
99|37|Acts against which there is no right of private defence
100|38|When the right of private defence of the body extends to causing death
101|39|When such right extends to causing any harm other than death
102|40|Commencement and continuance of the right of private defence of the body
103|41|When the right of private defence of property extends to causing death
104|42|When such right extends to causing any harm other than death
105|43|Commencement and continuance of the right of private defence of property
106|44|Right of private defence against deadly assault when there is risk of harm to innocent person
107|45|Abetment of a thing
108|46|Abettor
108A|47|Abetment in India of offences outside India
109|49|Punishment of abetment if the act abetted is committed in consequence and where no express provision is made for its punishment
110|50|Punishment of abetment if person abetted does act with a different intention from that of abettor
111|51|Liability of abettor when one act abetted and different act done
112|52|Abettor when liable to cumulative punishment for act abetted and for act done
113|53|Liability of abettor for an effect caused by the act abetted different from that intended by the abettor
114|54|Abettor present when offence is committed
115|55|Abetment of offence punishable with death or imprisonment for life
116|56|Abetment of offence punishable with imprisonment
117|57|Abetting commission of offence by the public or by more than ten persons
118|58|Concealing design to commit offence punishable with death or imprisonment for life
119|59|Public servant concealing design to commit offence which it is his duty to prevent
120|60|Concealing design to commit offence punishable with imprisonment
120A|61(1)|Definition of criminal conspiracy
120B|61(2)|Punishment of criminal conspiracy
121|147|Waging, or attempting to wage war, or abetting waging of war, against the Government of India
121A|148|Conspiracy to commit offences punishable by section 121
122|149|Collecting arms, etc., with intention of waging war against the Government of India
123|150|Concealing with intent to facilitate design to wage war
124|151|Assaulting President, Governor, etc., with intent to compel or restrain the exercise of any lawful power
124A||Sedition
125|153|Waging war against any Asiatic power in alliance with the Government of India
126|154|Committing depredation on territories of power at peace with the Government of India
127|155|Receiving property taken by war or depredation mentioned in sections 125 and 126
128|156|Public servant voluntarily allowing prisoner of State or war to escape
129|157|Public servant negligently suffering such prisoner to escape
130|158|Aiding escape of, rescuing or harbouring such prisoner
131|159|Abetting mutiny, attempting to seduce a soldier, sailor or airman from his duty
132|160|Abetment of mutiny, if mutiny is committed in consequence thereof
133|161|Abetment of assault by soldier, sailor or airman on his superior officer, when in execution of his office
134|162|Abetment of such assault, if the assault is committed
135|163|Abetment of desertion of soldier, sailor or airman
136|164|Harbouring deserter
137|165|Deserter concealed on board, merchant vessel through negligence of master
138|166|Abetment of act of insubordination by soldier, sailor or airman
139|167|Persons subject to certain Acts
140|168|Wearing garb or carrying token used by soldier, sailor or airman
141|189(1)|Unlawful assembly
142|189(2)|Being member of unlawful assembly
143|189(2)|Punishment
144|189(4)|Joining unlawful assembly armed with deadly weapon
145|189(3)|Joining or continuing in unlawful assembly, knowing it has been commanded to disperse
146|191(1)|Rioting
147|191(2)|Punishment for rioting
148|191(3)|Rioting, armed with deadly weapon
149|190|Every member of unlawful assembly guilty of offence committed in prosecution of common object
150|189(6)|Hiring, or conniving at hiring, of persons to join unlawful assembly
151|189(5)|Knowingly joining or continuing in assembly of five or more persons after it has been commanded to disperse
152|195(1),195(2)|Assaulting or obstructing public servant when suppressing riot, etc
153|192|Wantonly giving provocation with intent to cause riot, if rioting be committed; if not committed
153A|196|Promoting enmity between different groups on grounds of religion, race, place of birth, residence, language, etc., and doing acts prejudicial to maintenance of harmony
153AA||Carrying arms in a procession, or mass drill with arms
153B|197|Imputations, assertions prejudicial to national integration
154|193(1)|Owner or occupier of land on which an unlawful assembly is held
155|193(2)|Liability of person for whose benefit riot is committed
156|193(3)|Liability of agent of owner or occupier for whose benefit riot is committed
157|189(7)|Harbouring persons hired for an unlawful assembly
158|189(8),189(9)|Being hired to take part in an unlawful assembly or riot
159|194(1)|Affray
160|194(2)|Punishment for committing affray
166|198|Public servant disobeying law, with intent to cause injury to any person
166A|199|Public servant disobeying direction under law
166B|200|Punishment for non-treatment of victim
167|201|Public servant framing an incorrect document with intent to cause injury
168|202|Public servant unlawfully engaging in trade
169|203|Public servant unlawfully buying or bidding for property
170|204|Personating a public servant
171|205|Wearing garb or carrying token used by public servant with fraudulent intent
171A|169|Candidate, electoral right defined
171B|170|Bribery
171C|171|Undue influence at elections
171D|172|Personation at elections
171E|173|Punishment for bribery
171F|174|Punishment for undue influence or personation at an election
171G|175|False statement in connection with an election
171H|176|Illegal payment in connection with an election
171I|177|Failure to keep election accounts
172|206|Absconding to avoid service of summons or other proceeding
173|207|Preventing service of summons or other proceeding, or preventing publication thereof
174|208|Non-attendance in obedience to an order from public servant
174A|209|Non-appearance in response to a proclamation under section 82 of Act 2 of 1974
175|210|Omission to produce document or electronic record to public servant by person, legally bound to produce it
176|211|Omission to give notice or information to public servant by person legally bound to give it
177|212|Furnishing false information
178|213|Refusing oath or affirmation when duly required by public servant to make it
179|214|Refusing to answer public servant authorised to question
180|215|Refusing to sign statement
181|216|False statement on oath or affirmation to public servant or person authorised to administer an oath or affirmation
182|217|False information, with intent to cause public servant to use his lawful power to the injury of another person
183|218|Resistance to the taking of property by the lawful authority of a public servant
184|219|Obstructing sale of property offered for sale by authority of public servant
185|220|Illegal purchase or bid for property offered for sale by authority of public servant
186|221|Obstructing public servant in discharge of public functions
187|222|Omission to assist public servant when bound by law to give assistance
188|223|Disobedience to order duly promulgated by public servant
189|224|Threat of injury to public servant
190|225|Threat of injury to induce person to refrain from applying for protection to public servant
191|227|Giving false evidence
192|228|Fabricating false evidence
193|229|Punishment for false evidence
194|230|Giving or fabricating false evidence with intent to procure conviction of capital offence
195|231|Giving or fabricating false evidence with intent to procure conviction of offence punishable with imprisonment for life or imprisonment
195A|232|Threatening any person to give false evidence
196|233|Using evidence known to be false
197|234|Issuing or signing false certificate
198|235|Using as true a certificate known to be false
199|236|False statement made in declaration which is by law receivable as evidence
200|237|Using as true such declaration knowing it to be false
201|238|Causing disappearance of evidence of offence, or giving false information to screen offender
202|239|Intentional omission to give information of offence by person bound to inform
203|240|Giving false information respecting an offence committed
204|241|Destruction of document or electronic record to prevent its production as evidence
205|242|False personation for purpose of act or proceeding in suit or prosecution
206|243|Fraudulent removal or concealment of property to prevent its seizure as forfeited or in execution
207|244|Fraudulent claim to property to prevent its seizure as forfeited or in execution
208|245|Fraudulently suffering decree for sum not due
209|246|Dishonestly making false claim in Court
210|247|Fraudulently obtaining decree for sum not due
211|248|False charge of offence made with intent to injure
212|249|Harbouring offender
213|250|Taking gift, etc., to screen an offender from punishment
214|251|Offering gift or restoration of property in consideration of screening offender
215|252|Taking gift to help to recover stolen property, etc
216|253|Harbouring offender who has escaped from custody or whose apprehension has been ordered
216A|254|Penalty for harbouring robbers or dacoits
217|255|Public servant disobeying direction of law with intent to save person from punishment or property from forfeiture
218|256|Public servant framing incorrect record or writing with intent to save person from punishment or property from forfeiture
219|257|Public servant in judicial proceeding corruptly making report, etc., contrary to law
220|258|Commitment for trial or confinement by person having authority who knows that he is acting contrary to law
221|259|Intentional omission to apprehend on the part of public servant bound to apprehend
222|260|Intentional omission to apprehend on the part of public servant bound to apprehend person under sentence or lawfully committed
223|261|Escape from confinement or custody negligently suffered by public servant
224|262|Resistance or obstruction by a person to his lawful apprehension
225|263|Resistance or obstruction to lawful apprehension of another person
225A|264|Omission to apprehend, or sufferance of escape, on part of public servant, in cases not otherwise provided for
225B|265|Resistance or obstruction to lawful apprehension, or escape or rescue, in cases not otherwise provided for
227|266|Violation of condition of remission of punishment
228|267|Intentional insult or interruption to public servant sitting in judicial proceeding
228A|72,73|Disclosure of identity of the victim of certain offences, etc
229|268|Personation of a juror or assessor
229A|269|Failure by person released on bail or bond to appear in Court
230|178|Coin defined
231|178|Counterfeiting coin
232|178|Counterfeiting Indian coin
233|181|Making or selling instrument for counterfeiting coin
234|181|Making or selling instrument for counterfeiting Indian coin
235|181|Possession of instrument, or material for the purpose of using the same for counterfeiting coin
236||Abetting in India the counterfeiting out of India of coin
237|179|Import or export of counterfeit coin
238|179|Import or export of counterfeits of Indian coin
239|179|Delivery of coin, possessed with knowledge that it is counterfeit
240|179|Delivery of Indian coin, possessed with knowledge that it is counterfeit
241|179|Delivery of coin as genuine, which, when first possessed, the deliverer did not know to be counterfeit
242|180|Possession of counterfeit coin by person who knew it to be counterfeit when he became possessed thereof
243|180|Possession of Indian coin by person who knew it to be counterfeit when he became possessed thereof
244|187|Person employed in mint causing coin to be of different weight or composition from that fixed by law
245|188|Unlawfully taking coining instrument from mint
246|178|Fraudulently or dishonestly diminishing weight or altering composition of coin
247|178|Fraudulently or dishonestly diminishing weight or altering composition of Indian coin
248|178|Altering appearance of coin with intent that it shall pass as coin of different description
249|178|Altering appearance of Indian coin with intent that it shall pass as coin of different description
250|179|Delivery of coin, possessed with knowledge that it is altered
251|179|Delivery of Indian coin, possessed with knowledge that it is altered
252|180|Possession of coin by person who knew it to be altered when he became possessed thereof
253|180|Possession of Indian coin by person who knew it to be altered when he became possessed thereof
254|179|Delivery of coin as genuine which, when first possessed, the deliverer did not know to be altered
255|178|Counterfeiting Government stamp
256|181|Having possession of instrument or material for counterfeiting Government stamp
257|181|Making or selling instrument for counterfeiting Government stamp
258|179|Sale of counterfeit Government stamp
259|180|Having possession of counterfeit Government stamp
260|179|Using as genuine a Government stamp known to be counterfeit
261|183|Effacing, writing from substance bearing Government stamp, or removing from document a stamp used for it, with intent to cause loss to Government
262|184|Using Government stamp known to have been before used
263|185|Erasure of mark denoting that stamp has been used
263A|186|Prohibition of fictitious stamps
264||Fraudulent use of false instrument for weighing
265||Fraudulent use of false weight or measure
266||Being in possession of false weight or measure
267||Making or selling false weight or measure
268|270|Public nuisance
269|271|Negligent act likely to spread infection of disease dangerous to life
270|272|Malignant act likely to spread infection of disease dangerous to life
271|273|Disobedience to quarantine rule
272|274|Adulteration of food or drink intended for sale
273|275|Sale of noxious food or drink
274|276|Adulteration of drugs
275|277|Sale of adulterated drugs
276|278|Sale of drug as a different drug or preparation
277|279|Fouling water of public spring or reservoir
278|280|Making atmosphere noxious to health
279|281|Rash driving or riding on a public way
280|282|Rash navigation of vessel
281|283|Exhibition of false light, mark or buoy
282|284|Conveying person by water for hire in unsafe or overloaded vessel
283|285|Danger or obstruction in public way or line of navigation
284|286|Negligent conduct with respect to poisonous substance
285|287|Negligent conduct with respect to fire or combustible matter
286|288|Negligent conduct with respect to explosive substance
287|289|Negligent conduct with respect to machinery
288|290|Negligent conduct with respect to pulling down or repairing buildings
289|291|Negligent conduct with respect to animal
290|292|Punishment for public nuisance in cases not otherwise provided for
291|293|Continuance of nuisance after injunction to discontinue
292|294|Sale, etc., of obscene books, etc
293|295|Sale, etc., of obscene objects to young person
294|296|Obscene acts and songs
294A|297|Keeping lottery office
295|298|Injuring or defiling place of worship with intent to insult the religion of any class
295A|299|Deliberate and malicious acts intended to outrage religious feelings of any class, by insulting its religion or religious beliefs
296|300|Disturbing religious assembly
297|301|Trespassing on burial places, etc
298|302|Uttering words, etc., with deliberate intent to wound the religious feelings of any person
299|100|Culpable homicide
300|101|Murder
301|102|Culpable homicide by causing death of person other than person whose death was intended
302|103(1)|Punishment for murder
303|104|Punishment for murder by life-convict
304|105|Punishment for culpable homicide not amounting to murder
304A|106(1)|Causing death by negligence
304B|80|Dowry death
305|107|Abetment of suicide of child or insane person
306|108|Abetment of suicide
307|109|Attempt to murder
308|110|Attempt to commit culpable homicide
309||Attempt to commit suicide
310||Thug
311||Punishment
312|88|Causing miscarriage
313|89|Causing miscarriage without woman's consent
314|90|Death caused by act done with intent to cause miscarriage
315|91|Act done with intent to prevent child being born alive or to cause it to die after birth
316|92|Causing death of quick unborn child by act amounting to culpable homicide
317|93|Exposure and abandonment of child under twelve years, by parent or person having care of it
318|94|Concealment of birth by secret disposal of dead body
319|114|Hurt
320|116|Grievous hurt
321|115(1)|Voluntarily causing hurt
322|117(1)|Voluntarily causing grievous hurt
323|115(2)|Punishment for voluntarily causing hurt
324|118(1)|Voluntarily causing hurt by dangerous weapons or means
325|117(2)|Punishment for voluntarily causing grievous hurt
326|118(2)|Voluntarily causing grievous hurt by dangerous weapons or means
326A|124(1)|Voluntarily causing grievous hurt by use of acid, etc
326B|124(2)|Voluntarily throwing or attempting to throw acid
327|119(1)|Voluntarily causing hurt to extort property, or to constrain to an illegal act
328|123|Causing hurt by means of poison, etc., with intent to commit an offence
329|119(2)|Voluntarily causing grievous hurt to extort property, or to constrain to an illegal act
330|120(1)|Voluntarily causing hurt to extort confession, or to compel restoration of property
331|120(2)|Voluntarily causing grievous hurt to extort confession, or to compel restoration of property
332|121(1)|Voluntarily causing hurt to deter public servant from his duty
333|121(2)|Voluntarily causing grievous hurt to deter public servant from his duty
334|122(1)|Voluntarily causing hurt on provocation
335|122(2)|Voluntarily causing grievous hurt on provocation
336|125|Act endangering life or personal safety of others
337|125(a)|Causing hurt by act endangering life or personal safety of others
338|125(b)|Causing grievous hurt by act endangering life or personal safety of others
339|126(1)|Wrongful restraint
340|127(1)|Wrongful confinement
341|126(2)|Punishment for wrongful restraint
342|127(2)|Punishment for wrongful confinement
343|127(3)|Wrongful confinement for three or more days
344|127(4)|Wrongful confinement for ten or more days
345|127(5)|Wrongful confinement of person for whose liberation writ has been issued
346|127(6)|Wrongful confinement in secret
347|127(7)|Wrongful confinement to extort property, or constrain to illegal act
348|127(8)|Wrongful confinement to extort confession, or compel restoration of property
349|128|Force
350|129|Criminal force
351|130|Assault
352|131|Punishment for assault or criminal force otherwise than on grave provocation
353|132|Assault or criminal force to deter public servant from discharge of his duty
354|74|Assault or criminal force to woman with intent to outrage her modesty
354A|75|Sexual harassment and punishment for sexual harassment
354B|76|Assault or use of criminal force to woman with intent to disrobe
354C|77|Voyeurism
354D|78|Stalking
355|133|Assault or criminal force with intent to dishonour person, otherwise than on grave provocation
356|134|Assault or criminal force in attempt to commit theft of property carried by a person
357|135|Assault or criminal force in attempt wrongfully to confine a person
358|136|Assault or criminal force on grave provocation
359|137(1)|Kidnapping
360|137(1)(a)|Kidnapping from India
361|137(1)(b)|Kidnapping from lawful guardianship
362|138|Abduction
363|137(2)|Punishment for kidnapping
363A|139|Kidnapping or maiming a minor for purposes of begging
364|140(1)|Kidnapping or abducting in order to murder
364A|140(2)|Kidnapping for ransom, etc
365|140(3)|Kidnapping or abducting with intent secretly and wrongfully to confine person
366|87|Kidnapping, abducting or inducing woman to compel her marriage, etc
366A|96|Procuration of minor girl
366B|141|Importation of girl from foreign country
367|140(4)|Kidnapping or abducting in order to subject person to grievous hurt, slavery, etc
368|142|Wrongfully concealing or keeping in confinement, kidnapped or abducted person
369|97|Kidnapping or abducting child under ten years with intent to steal from its person
370|143|Trafficking of person
370A|144|Exploitation of a trafficked person
371|145|Habitual dealing in slaves
372|98|Selling minor for purposes of prostitution, etc
373|99|Buying minor for purposes of prostitution, etc
374|146|Unlawful compulsory labour
375|63|Rape
376|64,65(1)|Punishment for rape
376A|66|Punishment for causing death or resulting in persistent vegetative state of victim
376AB|65(2)|Punishment for rape on woman under twelve years of age
376B|67|Sexual intercourse by husband upon his wife during separation
376C|68|Sexual intercourse by a person in authority
376D|70(1)|Gang rape
376DA|70(2)|Punishment for gang rape on woman under sixteen years of age
376DB|70(2)|Punishment for gang rape on woman under twelve years of age
376E|71|Punishment for repeat offenders
377||Unnatural offences
378|303(1)|Theft
379|303(2)|Punishment for theft
380|305|Theft in dwelling house, etc
381|306|Theft by clerk or servant of property in possession of master
382|307|Theft after preparation made for causing death, hurt or restraint in order to the committing of the theft
383|308(1)|Extortion
384|308(2)|Punishment for extortion
385|308(3)|Putting person in fear of injury in order to commit extortion
386|308(5)|Extortion by putting a person in fear of death or grievous hurt
387|308(4)|Putting person in fear of death or of grievous hurt, in order to commit extortion
388|308(7)|Extortion by threat of accusation of an offence punishable with death or imprisonment for life, etc
389|308(6)|Putting person in fear of accusation of offence, in order to commit extortion
390|309(1)|Robbery
391|310(1)|Dacoity
392|309(4)|Punishment for robbery
393|309(5)|Attempt to commit robbery
394|309(6)|Voluntarily causing hurt in committing robbery
395|310(2)|Punishment for dacoity
396|310(3)|Dacoity with murder
397|311|Robbery or dacoity, with attempt to cause death or grievous hurt
398|312|Attempt to commit robbery or dacoity when armed with deadly weapon
399|310(4)|Making preparation to commit dacoity
400|310(6)|Punishment for belonging to gang of dacoits
401|313|Punishment for belonging to gang of thieves
402|310(5)|Assembling for purpose of committing dacoity
403|314|Dishonest misappropriation of property
404|315|Dishonest misappropriation of property possessed by deceased person at the time of his death
405|316(1)|Criminal breach of trust
406|316(2)|Punishment for criminal breach of trust
407|316(3)|Criminal breach of trust by carrier, etc
408|316(4)|Criminal breach of trust by clerk or servant
409|316(5)|Criminal breach of trust by public servant, or by banker, merchant or agent
410|317(1)|Stolen property
411|317(2)|Dishonestly receiving stolen property
412|317(3)|Dishonestly receiving property stolen in the commission of a dacoity
413|317(4)|Habitually dealing in stolen property
414|317(5)|Assisting in concealment of stolen property
415|318(1)|Cheating
416|319(1)|Cheating by personation
417|318(2)|Punishment for cheating
418|318(3)|Cheating with knowledge that wrongful loss may ensue to person whose interest offender is bound to protect
419|319(2)|Punishment for cheating by personation
420|318(4)|Cheating and dishonestly inducing delivery of property
421|320|Dishonest or fraudulent removal or concealment of property to prevent distribution among creditors
422|321|Dishonestly or fraudulently preventing debt being available for creditors
423|322|Dishonest or fraudulent execution of deed of transfer containing false statement of consideration
424|323|Dishonest or fraudulent removal or concealment of property
425|324(1)|Mischief
426|324(2)|Punishment for mischief
427|324(4),324(5)|Mischief causing damage to the amount of fifty rupees
428|325|Mischief by killing or maiming animal of the value of ten rupees
429|325|Mischief by killing or maiming cattle, etc., of any value or any animal of the value of fifty rupees
430|326(a)|Mischief by injury to works of irrigation or by wrongfully diverting water
431|326(b)|Mischief by injury to public road, bridge, river or channel
432|326(c)|Mischief by causing inundation or obstruction to public drainage attended with damage
433|326(d)|Mischief by destroying, moving or rendering less useful a light-house or sea-mark
434|326(e)|Mischief by destroying or moving, etc., a land-mark fixed by public authority
435|326(f)|Mischief by fire or explosive substance with intent to cause damage to amount of one hundred or (in case of agricultural produce) ten rupees
436|326(g)|Mischief by fire or explosive substance with intent to destroy house, etc
437|327(1)|Mischief with intent to destroy or make unsafe a decked vessel or one of twenty tons burden
438|327(2)|Punishment for the mischief described in section 437 committed by fire or explosive substance
439|328|Punishment for intentionally running vessel aground or ashore with intent to commit theft, etc
440|324(6)|Mischief committed after preparation made for causing death or hurt
441|329(1)|Criminal trespass
442|329(2)|House-trespass
443|330(1)|Lurking house-trespass
444||Lurking house-trespass by night
445|330(2)|House-breaking
446||House-breaking by night
447|329(3)|Punishment for criminal trespass
448|329(4)|Punishment for house-trespass
449|332(a)|House-trespass in order to commit offence punishable with death
450|332(b)|House-trespass in order to commit offence punishable with imprisonment for life
451|332(c)|House-trespass in order to commit offence punishable with imprisonment
452|333|House-trespass after preparation for hurt, assault or wrongful restraint
453|331(1)|Punishment for lurking house-trespass or house-breaking
454|331(3)|Lurking house-trespass or house-breaking in order to commit offence punishable with imprisonment
455|331(5)|Lurking house-trespass or house-breaking after preparation for hurt, assault or wrongful restraint
456|331(2)|Punishment for lurking house-trespass or house-breaking by night
457|331(4)|Lurking house-trespass or house-breaking by night in order to commit offence punishable with imprisonment
458|331(6)|Lurking house-trespass or house-breaking by night after preparation for hurt, assault, or wrongful restraint
459|331(7)|Grievous hurt caused whilst committing lurking house-trespass or house-breaking
460|331(8)|All persons jointly concerned in lurking house-trespass or house-breaking by night punishable where death or grievous hurt caused by one of them
461|334(1)|Dishonestly breaking open receptacle containing property
462|334(2)|Punishment for same offence when committed by person entrusted with custody
463|336(1)|Forgery
464|335|Making a false document
465|336(2)|Punishment for forgery
466|337|Forgery of record of Court or of public register, etc
467|338|Forgery of valuable security, will, etc
468|336(3)|Forgery for purpose of cheating
469|336(4)|Forgery for purpose of harming reputation
470|340(1)|Forged document or electronic record
471|340(2)|Using as genuine a forged document or electronic record
472|341(1)|Making or possessing counterfeit seal, etc., with intent to commit forgery punishable under section 467
473|341(2)|Making or possessing counterfeit seal, etc., with intent to commit forgery punishable otherwise
474|339|Having possession of document described in section 466 or 467, knowing it to be forged and intending to use it as genuine
475|342(1)|Counterfeiting device or mark used for authenticating documents described in section 467, or possessing counterfeit marked material
476|342(2)|Counterfeiting device or mark used for authenticating documents other than those described in section 467, or possessing counterfeit marked material
477|343|Fraudulent cancellation, destruction, etc., of will, authority to adopt, or valuable security
477A|344|Falsification of accounts
479|345(1)|Property mark
481|345(2)|Using a false property mark
482|345(3)|Punishment for using a false property mark
483|347(1)|Counterfeiting a property mark used by another
484|347(2)|Counterfeiting a mark used by a public servant
485|348|Making or possession of any instrument for counterfeiting a property mark
486|349|Selling goods marked with a counterfeit property mark
487|350(1)|Making a false mark upon any receptacle containing goods
488|350(2)|Punishment for making use of any such false mark
489|346|Tampering with property mark with intent to cause injury
489A|178|Counterfeiting currency-notes or bank-notes
489B|179|Using as genuine, forged or counterfeit currency-notes or bank-notes
489C|180|Possession of forged or counterfeit currency-notes or bank-notes
489D|181|Making or possessing instruments or materials for forging or counterfeiting currency-notes or bank-notes
489E|182|Making or using documents resembling currency-notes or bank-notes
491|357|Breach of contract to attend on and supply wants of helpless person
493|81|Cohabitation caused by a man deceitfully inducing a belief of lawful marriage
494|82(1)|Marrying again during lifetime of husband or wife
495|82(2)|Same offence with concealment of former marriage from person with whom subsequent marriage is contracted
496|83|Marriage ceremony fraudulently gone through without lawful marriage
497||Adultery
498|84|Enticing or taking away or detaining with criminal intent a married woman
498A|85,86|Husband or relative of husband of a woman subjecting her to cruelty
499|356(1)|Defamation
500|356(2)|Punishment for defamation
501|356(3)|Printing or engraving matter known to be defamatory
502|356(4)|Sale of printed or engraved substance containing defamatory matter
503|351(1)|Criminal intimidation
504|352|Intentional insult with intent to provoke breach of the peace
505|353|Statements conducing to public mischief
506|351(2),351(3)|Punishment for criminal intimidation
507|351(4)|Criminal intimidation by an anonymous communication
508|354|Act caused by inducing person to believe that he will be rendered an object of the Divine displeasure
509|79|Word, gesture or act intended to insult the modesty of a woman
510|355|Misconduct in public by a drunken person
511|62|Punishment for attempting to commit offences punishable with imprisonment for life or other imprisonment`, HI = `2|परिभाषा
3(5)|सामान्य आशय से कई व्यक्तियों का मिलकर किया गया काम
3|साधारण स्पष्टीकरण
4|दंड के प्रकार
5|दंड का लघुकरण
6|दंड की अवधि के भाग
7|कारावास कठोर या सादा
8|जुर्माना और उसे न देने पर कारावास
9|कई अपराधों से बने अपराध के दंड की सीमा
10|जब संदेह हो कि कई अपराधों में से कौन-सा किया गया
11|एकांत परिरोध
12|एकांत परिरोध की सीमा
13|पिछली दोषसिद्धि के बाद बढ़ा हुआ दंड
14|कानून से बँधे व्यक्ति का काम, या तथ्य की भूल
15|न्यायिक काम करते समय न्यायाधीश का काम
16|न्यायालय के निर्णय या आदेश के अनुसार किया गया काम
17|कानून से न्यायसंगत काम, या तथ्य की भूल
18|वैध काम करते समय दुर्घटना
19|बड़ी हानि रोकने के लिए, बिना आपराधिक आशय के किया गया काम
20|सात वर्ष से कम आयु के बच्चे का काम
21|सात से बारह वर्ष के नासमझ बच्चे का काम
22|विकृत चित्त व्यक्ति का काम
23|इच्छा के विरुद्ध दिए गए नशे में किया गया काम
24|नशे में किया गया ऐसा अपराध जिसमें आशय या ज्ञान आवश्यक हो
25|सम्मति से किया गया ऐसा काम जिससे मृत्यु या घोर उपहति की संभावना न हो
26|किसी के लाभ के लिए, उसकी सम्मति से, सद्भावपूर्वक किया गया काम
27|बच्चे या विकृत चित्त व्यक्ति के लाभ के लिए किया गया काम
28|भय या भ्रम में दी गई सम्मति
29|वे काम जो हानि से अलग भी अपराध हैं
30|बिना सम्मति, किसी के लाभ के लिए सद्भावपूर्वक किया गया काम
31|सद्भावपूर्वक दी गई सूचना
32|धमकी से विवश होकर किया गया काम
33|मामूली हानि का काम
34|निजी प्रतिरक्षा में किया गया काम
35|शरीर और संपत्ति की निजी प्रतिरक्षा का अधिकार
36|विकृत चित्त व्यक्ति के विरुद्ध निजी प्रतिरक्षा
37|वे काम जिनके विरुद्ध निजी प्रतिरक्षा का अधिकार नहीं
38|शरीर की प्रतिरक्षा में मृत्यु कारित करने तक का अधिकार
39|शरीर की प्रतिरक्षा में मृत्यु से कम हानि तक का अधिकार
40|शरीर की प्रतिरक्षा का अधिकार कब से कब तक
41|संपत्ति की प्रतिरक्षा में मृत्यु कारित करने तक का अधिकार
42|संपत्ति की प्रतिरक्षा में मृत्यु से कम हानि तक का अधिकार
43|संपत्ति की प्रतिरक्षा का अधिकार कब से कब तक
44|घातक हमले में प्रतिरक्षा, जब निर्दोष को हानि का जोखिम हो
45|दुष्प्रेरण (उकसाना या सहायता करना)
46|दुष्प्रेरक
47|भारत से बाहर के अपराध का भारत में दुष्प्रेरण
48|भारत में अपराध का भारत से बाहर से दुष्प्रेरण
49|दुष्प्रेरण का दंड, जब अपराध हो गया हो
50|दुष्प्रेरण का दंड, जब काम भिन्न आशय से किया गया हो
51|जब उकसाया कुछ और गया, हुआ कुछ और
52|उकसाए गए और किए गए, दोनों कामों का दंड
53|दुष्प्रेरण का आशय से भिन्न परिणाम
54|अपराध के समय दुष्प्रेरक का उपस्थित होना
55|मृत्यु या आजीवन कारावास वाले अपराध का दुष्प्रेरण
56|कारावास वाले अपराध का दुष्प्रेरण
57|जनता या दस से अधिक व्यक्तियों को उकसाना
58|मृत्यु या आजीवन कारावास वाले अपराध की योजना छिपाना
59|लोक सेवक का अपराध की योजना छिपाना
60|कारावास वाले अपराध की योजना छिपाना
61|आपराधिक षड्यंत्र
62|अपराध करने का प्रयास
63|बलात्कार की परिभाषा
64|बलात्कार का दंड
65|सोलह या बारह वर्ष से कम आयु की महिला से बलात्कार
66|बलात्कार में मृत्यु या लगातार अचेत अवस्था
67|अलग रह रही पत्नी से संबंध
68|प्राधिकार वाले व्यक्ति द्वारा संबंध
69|धोखे या विवाह के झूठे वादे से संबंध
70|सामूहिक बलात्कार
71|बलात्कार का दोबारा अपराध
72|यौन अपराध की पीड़िता की पहचान उजागर करना
73|न्यायालय की कार्यवाही बिना अनुमति छापना
74|महिला की लज्जा भंग करने के आशय से हमला
75|यौन उत्पीड़न
76|महिला को निर्वस्त्र करने के आशय से हमला
77|छिपकर देखना या चित्र लेना (ताक-झाँक)
78|पीछा करना (स्टॉकिंग)
79|शब्द, इशारे या काम से महिला की लज्जा का अनादर
80|दहेज मृत्यु
81|वैध विवाह का धोखा देकर साथ रहना
82|पति या पत्नी के जीवित रहते दूसरा विवाह
83|वैध विवाह के बिना कपट से विवाह की रस्म
84|विवाहित महिला को फुसलाकर ले जाना या रोकना
85|पति या उसके नातेदारों की क्रूरता
86|क्रूरता की परिभाषा
87|विवाह आदि के लिए विवश करने को महिला का अपहरण
88|गर्भपात कारित करना
89|महिला की सम्मति के बिना गर्भपात
90|गर्भपात के आशय से किए काम से मृत्यु
91|बच्चे को जीवित पैदा होने से रोकना
92|गर्भ में सजीव बच्चे की मृत्यु कारित करना
93|बारह वर्ष से कम आयु के बच्चे को छोड़ देना
94|शव छिपाकर जन्म छिपाना
95|अपराध के लिए बच्चे को काम पर लगाना
96|बच्चे को अवैध संबंध के लिए ले जाना
97|दस वर्ष से कम आयु के बच्चे से चोरी के लिए अपहरण
98|वेश्यावृत्ति आदि के लिए बच्चे को बेचना
99|वेश्यावृत्ति आदि के लिए बच्चे को खरीदना
100|आपराधिक मानव वध की परिभाषा
101|हत्या की परिभाषा
102|जिसे मारना चाहा, उससे भिन्न व्यक्ति की मृत्यु
103|हत्या का दंड
104|आजीवन कारावास के दोषी द्वारा हत्या
105|हत्या की कोटि में न आने वाला आपराधिक मानव वध (गैर इरादतन हत्या)
106|लापरवाही से मृत्यु
107|बच्चे या विकृत चित्त व्यक्ति को आत्महत्या के लिए उकसाना
108|आत्महत्या का दुष्प्रेरण
109|हत्या का प्रयास
110|आपराधिक मानव वध का प्रयास
111|संगठित अपराध
112|छोटे संगठित अपराध
113|आतंकवादी कृत्य
114|उपहति (चोट) की परिभाषा
115|जानबूझकर चोट पहुँचाना
116|घोर उपहति (गंभीर चोट) की परिभाषा
117|जानबूझकर गंभीर चोट पहुँचाना
118(1)|खतरनाक हथियार या साधन से चोट
118(2)|खतरनाक हथियार या साधन से गंभीर चोट
119|संपत्ति ऐंठने के लिए चोट या गंभीर चोट
120|संस्वीकृति लेने या संपत्ति लौटवाने के लिए चोट
121(1)|लोक सेवक को कर्तव्य से रोकने के लिए चोट
121(2)|लोक सेवक को कर्तव्य से रोकने के लिए गंभीर चोट
122|उकसावे पर पहुँचाई गई चोट
123|अपराध के आशय से विष या नशीला पदार्थ देना
124(1)|तेजाब से गंभीर चोट
124(2)|तेजाब फेंकना या फेंकने का प्रयास
125|दूसरों का जीवन या सुरक्षा संकट में डालने वाला काम
125(a)|ऐसे काम से चोट
125(b)|ऐसे काम से गंभीर चोट
126|किसी का रास्ता रोकना (सदोष अवरोध)
127|किसी को बंद करके या घेरकर रखना (सदोष परिरोध)
128|बल की परिभाषा
129|आपराधिक बल
130|हमले की परिभाषा
131|हमला या आपराधिक बल का दंड
132|लोक सेवक को कर्तव्य से रोकने के लिए हमला
133|अपमान के आशय से हमला
134|साथ ले जाई जा रही संपत्ति की चोरी के लिए हमला
135|किसी को बंद करने के प्रयास में हमला
136|गंभीर उकसावे पर हमला
137|व्यपहरण (नाबालिग को ले जाना)
138|अपहरण की परिभाषा
139|भीख मँगवाने के लिए बच्चे का अपहरण
140(1)|हत्या के लिए अपहरण
140(2)|फिरौती के लिए अपहरण
140(3)|छिपाकर बंद रखने के लिए अपहरण
140(4)|गंभीर चोट या दासता के लिए अपहरण
141|विदेश से लड़की या लड़के को लाना
142|अपहृत व्यक्ति को छिपाना या बंद रखना
143|मानव तस्करी
144|तस्करी के शिकार व्यक्ति का शोषण
145|दासों का आदतन व्यापार
146|अवैध बेगार
147|भारत सरकार के विरुद्ध युद्ध
148|भारत सरकार के विरुद्ध युद्ध का षड्यंत्र
149|युद्ध के लिए हथियार आदि जुटाना
150|युद्ध की योजना छिपाना
151|राष्ट्रपति, राज्यपाल आदि पर हमला
152|भारत की संप्रभुता, एकता और अखंडता को संकट में डालना
153|भारत के मित्र विदेशी राज्य के विरुद्ध युद्ध
154|मित्र विदेशी राज्य में लूटपाट
155|ऐसे युद्ध या लूट की संपत्ति लेना
156|लोक सेवक का राजकैदी को जानबूझकर भागने देना
157|लोक सेवक की लापरवाही से राजकैदी का भागना
158|राजकैदी को भागने में सहायता या शरण
159|सैनिक को विद्रोह या कर्तव्य छोड़ने के लिए उकसाना
160|विद्रोह का दुष्प्रेरण, जब विद्रोह हो जाए
161|सैनिक द्वारा वरिष्ठ अधिकारी पर हमले का दुष्प्रेरण
162|ऐसे हमले का दुष्प्रेरण, जब हमला हो जाए
163|सैनिक को भगोड़ा बनने के लिए उकसाना
164|भगोड़े सैनिक को शरण
165|व्यापारी जहाज पर छिपा भगोड़ा
166|सैनिक की अवज्ञा का दुष्प्रेरण
167|कुछ अधिनियमों के अधीन व्यक्ति
168|सैनिक की वर्दी या चिह्न का प्रयोग
169|अभ्यर्थी और निर्वाचन अधिकार की परिभाषा
170|चुनाव में रिश्वत की परिभाषा
171|चुनाव में अनुचित प्रभाव की परिभाषा
172|चुनाव में प्रतिरूपण (दूसरे के नाम से मत) की परिभाषा
173|चुनाव में रिश्वत का दंड
174|चुनाव में अनुचित प्रभाव या प्रतिरूपण का दंड
175|चुनाव के संबंध में झूठा कथन
176|चुनाव के संबंध में अवैध भुगतान
177|चुनाव का हिसाब न रखना
178|नकली सिक्के, सरकारी स्टांप या नोट बनाना
179|नकली सिक्के, स्टांप या नोट को असली के रूप में चलाना
180|नकली सिक्के, स्टांप या नोट पास रखना
181|नकली सिक्के, स्टांप या नोट बनाने का सामान
182|नोट से मिलते-जुलते कागज बनाना या चलाना
183|सरकारी स्टांप से लेख मिटाना या हटाना
184|पहले प्रयुक्त सरकारी स्टांप का प्रयोग
185|स्टांप के प्रयुक्त होने का चिह्न मिटाना
186|बनावटी स्टांप
187|टकसाल के कर्मचारी का गलत तौल का सिक्का बनवाना
188|टकसाल से सिक्का बनाने का उपकरण ले जाना
189|विधिविरुद्ध जमाव
190|विधिविरुद्ध जमाव के सामान्य उद्देश्य में किया गया अपराध
191(1)|बलवा (दंगा) की परिभाषा
191(2)|बलवा (दंगा) का दंड
191(3)|घातक हथियार के साथ बलवा
192|दंगा कराने के आशय से उकसाना
193|जिस भूमि पर या जिसके लिए दंगा हो, उसके स्वामी आदि का दायित्व
194|दंगा-झगड़ा (सार्वजनिक स्थान पर मारपीट)
195|दंगा रोकते लोक सेवक पर हमला या बाधा
196|धर्म, जाति आदि के आधार पर समूहों में शत्रुता बढ़ाना
197|राष्ट्रीय एकता के विरुद्ध लांछन या कथन
198|लोक सेवक का किसी को क्षति के लिए कानून की अवज्ञा
199|लोक सेवक का कानून के निर्देश की अवज्ञा
200|पीड़ित का उपचार न करना
201|लोक सेवक का गलत दस्तावेज बनाना
202|लोक सेवक का अवैध व्यापार
203|लोक सेवक का अवैध रूप से संपत्ति खरीदना
204|लोक सेवक का रूप धरना
205|कपट से लोक सेवक की वर्दी या चिह्न का प्रयोग
206|समन से बचने के लिए फरार होना
207|समन की तामील रोकना
208|लोक सेवक के आदेश पर उपस्थित न होना
209|उद्घोषणा के बाद भी उपस्थित न होना
210|लोक सेवक को दस्तावेज न देना
211|लोक सेवक को सूचना न देना
212|झूठी सूचना देना
213|शपथ लेने से इनकार
214|लोक सेवक के प्रश्न का उत्तर न देना
215|कथन पर हस्ताक्षर से इनकार
216|शपथ पर लोक सेवक के सामने झूठा कथन
217|किसी को क्षति पहुँचवाने के लिए लोक सेवक को झूठी सूचना
218|लोक सेवक द्वारा संपत्ति लिए जाने का प्रतिरोध
219|लोक सेवक द्वारा बिक्री में बाधा
220|लोक सेवक की बिक्री में अवैध खरीद या बोली
221|लोक सेवक के काम में बाधा
222|लोक सेवक की सहायता न करना
223|लोक सेवक के आदेश की अवज्ञा
224|लोक सेवक को क्षति की धमकी
225|संरक्षण माँगने से रोकने के लिए धमकी
226|लोक सेवक को विवश करने या रोकने के लिए आत्महत्या का प्रयास
227|झूठा साक्ष्य देना, परिभाषा
228|झूठा साक्ष्य गढ़ना, परिभाषा
229|झूठे साक्ष्य का दंड
230|मृत्युदंड वाले अपराध में दोषसिद्धि के लिए झूठा साक्ष्य
231|आजीवन या लंबे कारावास वाले अपराध में झूठा साक्ष्य
232|झूठा साक्ष्य देने के लिए धमकाना
233|झूठा जानते हुए साक्ष्य का प्रयोग
234|झूठा प्रमाणपत्र देना या उस पर हस्ताक्षर
235|झूठे प्रमाणपत्र को सच्चे के रूप में प्रयोग करना
236|साक्ष्य योग्य घोषणा में झूठा कथन
237|ऐसी झूठी घोषणा को सच्ची के रूप में प्रयोग करना
238|अपराधी को बचाने के लिए साक्ष्य मिटाना या झूठी सूचना
239|अपराध की सूचना देने को बाध्य व्यक्ति का चुप रहना
240|हुए अपराध के बारे में झूठी सूचना
241|साक्ष्य में पेश होने से रोकने के लिए दस्तावेज नष्ट करना
242|वाद या अभियोजन में दूसरे का रूप धरना
243|जब्ती या निष्पादन से बचाने के लिए संपत्ति हटाना या छिपाना
244|जब्ती या निष्पादन से बचाने के लिए संपत्ति पर झूठा दावा
245|जो राशि देय नहीं, उसकी डिक्री कपट से होने देना
246|न्यायालय में बेईमानी से झूठा दावा
247|जो राशि देय नहीं, उसकी डिक्री कपट से लेना
248|क्षति पहुँचाने के आशय से अपराध का झूठा आरोप
249|अपराधी को शरण
250|अपराधी को दंड से बचाने के लिए उपहार लेना
251|अपराधी को बचाने के बदले उपहार देना
252|चोरी की संपत्ति वापस दिलाने के लिए उपहार लेना
253|अभिरक्षा से भागे या वांछित अपराधी को शरण
254|लुटेरों या डाकुओं को शरण
255|किसी को दंड से बचाने के लिए लोक सेवक की अवज्ञा
256|किसी को दंड से बचाने के लिए लोक सेवक का गलत अभिलेख
257|न्यायिक कार्यवाही में लोक सेवक का भ्रष्ट आदेश या रिपोर्ट
258|जानते हुए अवैध रूप से विचारण या परिरोध के लिए भेजना
259|गिरफ्तार करने को बाध्य लोक सेवक का जानबूझकर चूकना
260|दंडादिष्ट व्यक्ति को गिरफ्तार न करना या भागने देना
261|लोक सेवक की लापरवाही से अभिरक्षा से भागना
262|अपनी वैध गिरफ्तारी में बाधा
263|दूसरे की वैध गिरफ्तारी में बाधा
264|अन्य मामलों में लोक सेवक का गिरफ्तार न करना
265|अन्य मामलों में गिरफ्तारी में बाधा, भागना या छुड़ाना
266|दंड की माफी की शर्त तोड़ना
267|न्यायिक कार्यवाही में बैठे लोक सेवक का अपमान या बाधा
268|असेसर का रूप धरना
269|जमानत या बंधपत्र पर छूटकर न्यायालय में न आना
270|लोक न्यूसेंस की परिभाषा
271|लापरवाही से संक्रमण फैलाने वाला काम
272|दुर्भाव से संक्रमण फैलाने वाला काम
273|क्वारंटीन के नियम की अवज्ञा
274|खाने-पीने की वस्तु में मिलावट
275|हानिकारक खाने-पीने की वस्तु बेचना
276|दवा में मिलावट
277|मिलावटी दवा बेचना
278|एक दवा को दूसरी बताकर बेचना
279|सार्वजनिक जलस्रोत का पानी गंदा करना
280|वातावरण को स्वास्थ्य के लिए हानिकारक बनाना
281|सार्वजनिक मार्ग पर उतावलेपन से गाड़ी चलाना
282|उतावलेपन से जलयान चलाना
283|जलमार्ग में भ्रामक प्रकाश या चिह्न
284|असुरक्षित या अधिक भरी नाव में सवारी
285|सार्वजनिक मार्ग में संकट या बाधा
286|विषैले पदार्थ में लापरवाही
287|आग या ज्वलनशील वस्तु में लापरवाही
288|विस्फोटक पदार्थ में लापरवाही
289|मशीनरी में लापरवाही
290|भवन गिराने, सुधारने या बनाने में लापरवाही
291|पशु के संबंध में लापरवाही
292|लोक न्यूसेंस का दंड
293|रोक के बाद भी न्यूसेंस जारी रखना
294|अश्लील पुस्तक आदि की बिक्री
295|बच्चे को अश्लील वस्तु बेचना
296|अश्लील काम और गाने
297|लॉटरी कार्यालय रखना
298|धर्म के अपमान के आशय से उपासना स्थल को क्षति
299|धार्मिक भावनाएँ भड़काने के लिए जानबूझकर किया गया काम
300|धार्मिक सभा में विघ्न
301|कब्रिस्तान आदि में अतिचार
302|धार्मिक भावनाओं को ठेस पहुँचाने वाले शब्द
303|चोरी
304|झपटमारी
305|घर, वाहन या उपासना स्थल आदि में चोरी
306|लिपिक या सेवक द्वारा मालिक की संपत्ति की चोरी
307|मृत्यु, चोट या रोक की तैयारी के साथ चोरी
308|उद्दापन (जबरन वसूली)
309|लूट
309(6)|लूट में चोट पहुँचाना
310|डकैती
310(3)|हत्या के साथ डकैती
310(4)|डकैती की तैयारी
310(5)|डकैती के लिए एकत्र होना
310(6)|डाकुओं के गिरोह का सदस्य होना
311|मृत्यु या गंभीर चोट के प्रयास के साथ लूट या डकैती
312|घातक हथियार के साथ लूट या डकैती का प्रयास
313|लुटेरों या चोरों के गिरोह का सदस्य होना
314|संपत्ति का बेईमानी से दुर्विनियोग
315|मृत व्यक्ति की संपत्ति का दुर्विनियोग
316|आपराधिक न्यासभंग (अमानत में खयानत)
316(4)|लिपिक या सेवक द्वारा आपराधिक न्यासभंग
316(5)|लोक सेवक, बैंकर या अभिकर्ता द्वारा आपराधिक न्यासभंग
317|चोरी की संपत्ति
317(2)|चोरी की संपत्ति बेईमानी से लेना
318|छल (धोखाधड़ी)
318(4)|छल करके संपत्ति दिलवाना
319|दूसरा व्यक्ति बनकर छल
320|लेनदारों से बचाने के लिए संपत्ति हटाना या छिपाना
321|ऋण को लेनदारों के लिए उपलब्ध न होने देना
322|प्रतिफल का झूठा कथन वाला अंतरण विलेख
323|संपत्ति बेईमानी से हटाना या छिपाना
324|रिष्टि (संपत्ति को नुकसान)
325|पशु को मारकर या विकलांग करके रिष्टि
326|सिंचाई, सड़क, जल निकासी, आग आदि से रिष्टि
326(f)|आग या विस्फोटक से रिष्टि
326(g)|घर आदि नष्ट करने के लिए आग या विस्फोटक से रिष्टि
327|रेल, वायुयान या जलयान को नष्ट या असुरक्षित करना
328|चोरी आदि के लिए जलयान को किनारे चढ़ाना
329|आपराधिक अतिचार और गृह अतिचार (घर में घुसना)
330|प्रच्छन्न गृह अतिचार और गृहभेदन की परिभाषा
331|गृह अतिचार या गृहभेदन (सेंध) का दंड
332|अपराध करने के लिए घर में घुसना
333|चोट या हमले की तैयारी के साथ घर में घुसना
334|बंद पात्र को बेईमानी से तोड़कर खोलना
335|मिथ्या दस्तावेज बनाना
336|कूटरचना (जालसाजी)
336(3)|छल के लिए कूटरचना
336(4)|ख्याति को हानि के लिए कूटरचना
337|न्यायालय के अभिलेख या लोक रजिस्टर की कूटरचना
338|मूल्यवान प्रतिभूति, वसीयत आदि की कूटरचना
339|कूटरचित अभिलेख या प्रतिभूति पास रखना
340|कूटरचित दस्तावेज को असली के रूप में प्रयोग करना
341|कूटरचना के लिए नकली मुहर आदि
342|प्रमाणित करने वाले चिह्न की नकल
343|वसीयत आदि को कपट से रद्द या नष्ट करना
344|लेखा (हिसाब) में हेराफेरी
345|संपत्ति चिह्न
346|क्षति के आशय से संपत्ति चिह्न बिगाड़ना
347|संपत्ति चिह्न की नकल
348|नकली संपत्ति चिह्न बनाने का उपकरण
349|नकली संपत्ति चिह्न वाला माल बेचना
350|माल के पात्र पर झूठा चिह्न
351|आपराधिक धमकी
351(4)|गुमनाम संदेश से आपराधिक धमकी
352|शांति भंग के आशय से जानबूझकर अपमान
353|लोक रिष्टि कराने वाले कथन (अफवाह)
354|दैवी अप्रसन्नता का भय दिखाकर काम कराना
355|नशे में सार्वजनिक स्थान पर दुराचरण
356|मानहानि
357|असहाय व्यक्ति की देखभाल का अनुबंध तोड़ना`, NEW = `48|Abetment outside India for an offence in India
69|Sexual intercourse by deceitful means or a false promise of marriage
95|Hiring, employing or engaging a child to commit an offence
103(2)|Murder by a group of five or more on grounds such as race, caste, language or belief|जाति, भाषा, विश्वास आदि के आधार पर पाँच या अधिक के समूह द्वारा हत्या
106(2)|Death by rash driving and leaving without reporting it (not yet in force)|उतावली ड्राइविंग से मृत्यु और बिना सूचना भाग जाना (अभी लागू नहीं)
111|Organised crime
112|Petty organised crime
113|Terrorist act
117(3)|Grievous hurt causing permanent disability or a persistent vegetative state|स्थायी विकलांगता या लगातार अचेत अवस्था वाली गंभीर चोट
117(4)|Grievous hurt by a group of five or more on grounds such as race, caste, language or belief|जाति, भाषा, विश्वास आदि के आधार पर पाँच या अधिक के समूह द्वारा गंभीर चोट
152|Act endangering sovereignty, unity and integrity of India
226|Attempt to commit suicide to compel or restrain a public servant
304|Snatching
324(3)|Mischief to property of the Government or a local authority|सरकार या स्थानीय निकाय की संपत्ति को नुकसान
341(3)|Possessing a seal or plate knowing it to be counterfeit|नकली जानते हुए मुहर या प्लेट पास रखना
341(4)|Using a counterfeit seal or plate as genuine|नकली मुहर या प्लेट को असली के रूप में प्रयोग करना`;
  const rows = IPC.split('\n').map(l => { const [o, n, h] = l.split('|'); return { o, n: n ? n.split(/,(?![^(]*\))/) : [], h }; });
  const hin = {}; HI.split('\n').forEach(l => { const [k, h] = l.split('|'); hin[k] = h; });
  const fresh = NEW.split('\n').map(l => { const [n, h, x] = l.split('|'); if (x) hin[n] = x; return { n, h }; });
  const base = s => s.replace(/\(.*/, ''), hindi = n => hin[n] || hin[base(n)] || '';
  const goneHi = { '124A': 'राजद्रोह', '309': 'आत्महत्या का प्रयास', '377': 'प्रकृति विरुद्ध अपराध', '497': 'जारकर्म (व्यभिचार)', '310': 'ठग', '311': 'ठग का दंड', '444': 'रात में प्रच्छन्न गृह अतिचार', '446': 'रात में गृहभेदन', '153AA': 'जुलूस में हथियार ले जाना या हथियारों के साथ सामूहिक अभ्यास', '236': 'भारत से बाहर नकली सिक्के बनाने का दुष्प्रेरण', '264': 'तौलने के खोटे उपकरण का प्रयोग', '265': 'खोटे बाट या माप का प्रयोग', '266': 'खोटे बाट या माप पास रखना', '267': 'खोटे बाट या माप बनाना या बेचना', '50': 'धारा शब्द की परिभाषा' };
  const omitted = /^(56|58|59|61|62|138A|161|162|163|164|165|165A|216B|226|478|480|490|492)$/;
  // "302, 34/120B", "धारा ४९८क", "376 (2)", "ipc 420 bns" -> list of sections
  const read = s => (String(s || '').replace(/[०-९]/g, c => String.fromCharCode(c.charCodeAt(0) - 2406 + 48)).replace(/(\d)\s*[-–]?\s*क(?![\u0900-\u097F])/g, '$1A').replace(/(\d)\s*[-–]?\s*ख(?![\u0900-\u097F])/g, '$1B').toUpperCase()
    .match(/\d+(?:\s*[-–]?\s*(?:AA|AB|DA|DB|[A-I])(?![A-Z]))?(?:\s*\([0-9A-Z]+\))*/g) || []).map(x => x.replace(/[\s–-]/g, ''));
  const old = q => { const k = base(q), n = parseInt(k, 10), r = rows.find(x => x.o === k); if (r) return { q: k, row: r }; if (n < 34 || k === '52A' || k === '53A' || k === '29A') return { q: k, defn: n < 54 }; return { q: k, omitted: omitted.test(k) }; };
  const back = q => {
    const b = base(q), sub = q !== b && !/\([A-Z]\)$/.test(q) ? q.match(/^\d+\(\d+\)/) : null, hit = n => sub ? n === sub[0] || n === b : base(n) === b, m = new Map();
    rows.forEach(r => r.n.forEach(n => { if (hit(n)) (m.get(n) || m.set(n, { n, from: [] }).get(n)).from.push(r); }));
    fresh.forEach(x => { if (hit(x.n)) m.set(x.n, { n: x.n, from: [], h: x.h }); });
    const v = n => (n.match(/\d+|[a-g]/g) || []).map(x => isNaN(x) ? x.charCodeAt(0) - 96 : +x);
    if (b === '2') m.clear(); // definitions
    return { q, list: [...m.values()].sort((a, c) => { const x = v(a.n), y = v(c.n); return x[0] - y[0] || (x[1] || 0) - (y[1] || 0); }), defn: +b >= 1 && +b <= 3 };
  };
  return { rows, read, old, back, hindi, goneHi };
})();
if (typeof module !== 'undefined') module.exports = IpcBns;
if (typeof document !== 'undefined' && typeof Calc === 'object' && Calc.box) Calc.box('ipc', u => {
  const t = u.t, H = u.hi, NOTE = {
    '302': t('Murder by a group of five or more on grounds such as caste, language or belief is section 103(2).', 'जाति, भाषा, विश्वास आदि के आधार पर पाँच या अधिक के समूह द्वारा हत्या धारा 103(2) में है।'),
    '304A': t('Section 106(2), on leaving the place after a road death, has not been brought into force.', 'सड़क पर मृत्यु के बाद भाग जाने वाली धारा 106(2) अभी लागू नहीं हुई है।'),
    '376': t('Section 65(1) applies when she is under sixteen years.', 'सोलह वर्ष से कम आयु की पीड़िता के मामले में धारा 65(1) लगती है।'),
    '379': t('Snatching is now a separate offence, section 304.', 'झपटमारी अब अलग अपराध है, धारा 304।'),
    '427': t('Section 324(4) is for damage of 20,000 rupees or more but below one lakh, and 324(5) for one lakh or more. Smaller damage falls in 324(2).', 'धारा 324(4) बीस हजार रुपये से लेकर एक लाख से कम के नुकसान के लिए है और 324(5) एक लाख या अधिक के लिए। इससे कम नुकसान 324(2) में आता है।'),
    '498A': t('Section 85 gives the punishment and section 86 the meaning of cruelty.', 'धारा 85 में दंड है और धारा 86 में क्रूरता का अर्थ।'),
    '506': t('Section 351(3) is for a threat of death, grievous hurt and the like. Other threats fall in 351(2).', 'मृत्यु, गंभीर चोट आदि की धमकी धारा 351(3) में है। बाकी धमकियाँ 351(2) में आती हैं।'),
    '124A': t('Section 152, on acts endangering the sovereignty, unity and integrity of India, is a new offence in different words.', 'भारत की संप्रभुता, एकता और अखंडता को संकट में डालने वाली धारा 152 अलग शब्दों वाला नया अपराध है।'),
    '309': t('Only an attempt made to compel or restrain a public servant is an offence now, under section 226.', 'अब केवल लोक सेवक को विवश करने या रोकने के लिए किया गया प्रयास अपराध है, धारा 226 में।'),
    '497': t("The Hon'ble Supreme Court had already struck it down in 2018 (Joseph Shine v. Union of India).", 'माननीय उच्चतम न्यायालय इसे 2018 में ही निरस्त कर चुका था (जोसफ शाइन बनाम भारत संघ)।') };
  const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + t(' and ', ' और ') + a[a.length - 1];
  const nm = r => H ? (r.n.length ? IpcBns.hindi(r.n[0]) || r.h : IpcBns.goneHi[r.o] || r.h) : r.h;
  return () => {
    const mode = u.f('mode').value, list = [...new Set(IpcBns.read(u.f('q').value))].slice(0, 15), d = u.date('d');
    u.box.querySelector('[data-p="lo"]').hidden = mode === 'n'; u.box.querySelector('[data-p="ln"]').hidden = mode !== 'n';
    if (u.f('q').value.trim() && !list.length) { u.err('q', t('Please write the number of the section, for example 420.', 'कृपया धारा की संख्या लिखें, जैसे 420।')); return; }
    list.forEach(q => {
      if (mode === 'n') {
        const r = IpcBns.back(q);
        if (!r.list.length) { u.card('BNS ' + q, r.defn ? t('Definitions and general matter', 'परिभाषाएँ और सामान्य बातें') : t('No such section', 'ऐसी कोई धारा नहीं'), [r.defn ? '' : t('The BNS has 358 sections.', 'बीएनएस में 358 धाराएँ हैं।')]); return; }
        r.list.forEach(x => u.card('BNS ' + x.n, x.from.length ? 'IPC ' + and(x.from.map(y => y.o)) : t('New, not in the IPC', 'नई धारा, आईपीसी में नहीं थी'), [H ? IpcBns.hindi(x.n) : x.h || [...new Set(x.from.slice(0, 3).map(y => y.h))].join('; ')]));
        return;
      }
      const r = IpcBns.old(q);
      if (r.row) u.card('IPC ' + r.q, r.row.n.length ? 'BNS ' + and(r.row.n) : t('No such section in the BNS', 'बीएनएस में ऐसी धारा नहीं है'), [nm(r.row), NOTE[r.q]]);
      else u.card('IPC ' + r.q, r.defn ? t('Definitions, now in sections 2 and 3', 'परिभाषाएँ, अब धारा 2 और 3 में') : r.omitted ? t('Removed from the IPC long ago', 'आईपीसी से बहुत पहले हटाई जा चुकी') : t('No such section', 'ऐसी कोई धारा नहीं'), [r.defn || r.omitted ? '' : t('The IPC had 511 sections. Please check the number.', 'आईपीसी में 511 धाराएँ थीं। कृपया संख्या जाँच लें।')]);
    });
    if (d) u.note(d < Date.UTC(2024, 6, 1) ? t('The incident is before 1 July 2024, so the IPC sections apply, even if the FIR was written later. If the acts went on after that date, sections of both may be named.', 'घटना 1 जुलाई 2024 से पहले की है, इसलिए आईपीसी की धाराएँ लगेंगी, चाहे एफआईआर बाद में लिखी गई हो। यदि घटनाएँ उस तारीख के बाद भी चलती रहीं, तो दोनों की धाराएँ लग सकती हैं।') : t('The incident is on or after 1 July 2024, so the BNS sections apply.', 'घटना 1 जुलाई 2024 या उसके बाद की है, इसलिए बीएनएस की धाराएँ लगेंगी।'));
  };
});
