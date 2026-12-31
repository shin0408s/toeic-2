// 1行が1グループ（同じ品詞から選択肢を作る）
const EXAMPLES=[
`allocate|The board will ___ more money to advertising next year.
approve|A manager must ___ all vacation requests.
attach|Please ___ your résumé to the e-mail.
attend|All new employees must ___ the orientation.
commute|Many staff members ___ to the office by train.
exceed|Baggage must not ___ 20 kilograms, or you will pay extra.
postpone|We had to ___ the picnic until next week because of rain.
purchase|You can ___ tickets online or at the box office.
renew|Don't forget to ___ your passport before it expires.
reimburse|The company will ___ you for your travel expenses.
renovate|The hotel will close for two months to ___ its lobby.
resign|He plans to ___ from his job and start his own business.
negotiate|We hope to ___ a lower price with the supplier.
install|A technician will come to ___ the new software.
inspect|Officials will ___ the factory for safety problems.
hesitate|If you have any questions, do not ___ to contact us.
distribute|Volunteers will ___ flyers to people on the street.
recruit|The firm visits universities to ___ new engineers.
confirm|Please call the hotel to ___ your reservation.
enclose|I ___ a check with this letter.`,
`agenda|The first item on the meeting ___ is the budget.
invoice|We sent the client an ___ for the work completed.
receipt|Keep your ___ in case you want to return the item.
itinerary|Your travel ___ lists all flights and hotel stays.
warranty|The printer is still under ___, so the repair is free.
deadline|The ___ for applications is Friday at 5 p.m.
venue|The hotel ballroom is the ___ for this year's banquet.
warehouse|Extra stock is stored in a ___ near the port.
applicant|Each ___ will be interviewed by two managers.
colleague|A ___ of mine in the sales team helped me with the report.
beverage|A free ___ such as coffee or tea comes with lunch.
revenue|Strong online sales increased the company's annual ___.
merger|The ___ of the two banks created a much larger company.
headquarters|The company moved its ___ from Osaka to Tokyo.
brochure|This ___ describes our tour packages with photos.
inquiry|Thank you for your ___ about our services.
shipment|The ___ of parts will arrive on Tuesday.
vacancy|We have a job ___ in the accounting department.
detour|Road construction forced drivers to take a ___.
refund|The customer returned the shoes and asked for a full ___.`,
`confidential|These files are ___, so do not show them to anyone.
mandatory|Attendance is ___; no one may skip the training.
fragile|The box is marked ___ because it contains glassware.
eligible|Only full-time staff are ___ for this benefit.
durable|This suitcase is very ___ and will last for years.
flexible|Our ___ schedule lets you choose when to start work.
valid|Your ticket is ___ for three months from today.
overdue|The library book is two weeks ___.
reluctant|She was ___ to move because she liked her town.
proficient|Applicants should be ___ in both English and Japanese.
consecutive|It rained for five ___ days.
tentative|The date is ___ and may still change.
courteous|Staff should always be ___ to customers.
profitable|The new store became ___ and now earns money every month.
complimentary|Guests receive a ___ breakfast at no extra charge.`
];
