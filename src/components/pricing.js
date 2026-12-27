function publicPricing(){
 const free=benefits('Free'),plus=benefits('Premium')
 const saving=Math.round(100*(1-prices.annual/(12*prices.monthly)))
 const rows=[
 ['Ask Udrusu',free.questions+' AI question a day',plus.questions+' AI questions a day'],
 ['Personal notebook',free.notes+' entries','Unlimited entries'],
 ['Reading room','First '+free.readings+' passages','All '+plus.readings+' passages'],
 ['Review','Spaced review and past mistakes','Also practise your weakest topics'],
 ['Practice','All 552 course exercises','Extra listening, sentence transformations and vowel restoration'],
 ['Vowel marks','Choose how much to show','Also adjust automatically as you learn'],
 ['Progress','Scores and completion certificate','Topic mastery and weekly reports by email'],
 ['PDF downloads','Completion certificate','Also notebook, checkpoint reports and academic transcript']
 ]
 return `<div id="pricing" hidden>
 <div class="priceIntro"><small>Madina Arabic · Book 1</small>
 <h1>Learn all of Book 1 for free.</h1>
 <p>Every plan includes 23 lessons, vocabulary recordings, grammar notes, Qur’an and hadith examples, and all six checkpoints.</p></div>
 <div class="pricePair">
 <div class="priceBasic"><small>Free</small>
 <h2>$0</h2>
 <p>Work through the course at your own pace. Save your progress and review words and rules as they come due.</p>
 ${btn('Create a free account →','auth()','go')}</div>
 <div class="pricePlus"><small><img src="/favicon.svg?v=kufic02m" width="21" height="21" alt="">Premium</small>
 <h2>${money(prices.monthly)} <span>/ month</span></h2>
 <p>Get more help from Ask Udrusu, practise your weakest topics and track your progress each week.</p>
 <div class="yearPrice"><strong>${money(prices.annual)} / year</strong> · ${money(prices.annual/12)} a month <b>Save ${saving}%</b></div>
 <div class="priceInfo">Premium subscriptions are coming soon.</div></div></div>
 <h2>Compare plans</h2>
 <table aria-label="Free and Premium features"><thead><tr><th scope="col">Study tools</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead>
 <tbody>${rows.map(([name,a,b])=>'<tr><th scope="row">'+name+'</th><td>'+a+'</td><td>'+b+'</td></tr>').join('')}</tbody></table>
 <p class="priceInfo">AI questions require a verified email. Limits reset at midnight UTC. Free AI access also depends on the shared monthly budget.</p>
 <a href="#curriculum">Explore the curriculum →</a></div>`
}
