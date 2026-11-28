const {Telegraf}=require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi,there im a SECE counsellor bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696,77.0601)
})
bot.launch();
console.log("bot started")