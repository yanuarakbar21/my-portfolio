# 📖 LANGKAH DEMI LANGKAH: Dari Awal Sampai Build Project

Panduan VISUAL step-by-step untuk memastikan Anda tidak salah.

---

## 🎯 TUJUAN
Menjalankan OpenClaude dan membuat ticket booking system Laravel.

---

## STEP 1: Buka Terminal PowerShell

### Cara 1: Buka PowerShell Langsung
1. Tekan `Win + X`
2. Pilih `Windows PowerShell` atau `Terminal`

### Cara 2: Buka dari File Explorer
1. Buka File Explorer
2. Navigate ke: `C:\Users\lenovo\.gemini\antigravity\scratch\my-portfolio`
3. Klik `File` → `Open Windows PowerShell here`

### Cara 3: Buka dari VS Code (Recommended)
1. Buka VS Code
2. Tekan `Ctrl + ~` (backtick)
3. Terminal akan terbuka di bawah

---

## STEP 2: Navigate ke Project Folder

Dalam terminal, ketik:

```powershell
cd C:\Users\lenovo\.gemini\antigravity\scratch\my-portfolio
```

Press Enter.

**Anda akan lihat:**
```
PS C:\Users\lenovo\.gemini\antigravity\scratch\my-portfolio>
```

---

## STEP 3: Verifikasi API Key Sudah Tersimpan

Ketik:
```powershell
type .openclaude.json
```

Press Enter.

**Anda akan lihat output seperti:**
```json
{
  "provider": {
    "type": "openai",
    "apiKey": "sk-proj-...",
    "model": "gpt-4o"
  }
}
```

Jika muncul ini = ✅ API Key sudah ter-setup!

---

## STEP 4: Jalankan OpenClaude

Ketik:
```powershell
openclaude
```

Press Enter.

**Anda akan lihat output yang panjang:**

```
      _                        _                     _
   | |                      | |                   | |
   | | ______               | |       __ _ _   _  | | |__
   | ||  _   |  ___    __   | |  _   / _` | | | | | | |  _ \
   | || |_) |  / _ \  / _|  | | | | | (_| | |_| | | | | | | |
   |_||  __/  | (_) | \__|  |_|_|_|  \__,_| \___/  |_|_| |_| |_|
      | |
      |_|

✨ Any model. Every tool. Zero limits. ✨

Provider: Anthropic
Model: claude-sonnet-4-6
Endpoint: https://api.anthropic.com

● cloud       Ready - type /help to begin

openclaude v0.14.0
>
```

**🎯 PENTING:** Tunggu sampai Anda melihat:
- Garis `openclaude v0.14.0`
- Prompt `>` (dengan underscore/cursor)

---

## STEP 5: Lihat Prompt Berubah

**Sebelum:**
```
PS C:\Users\lenovo\.gemini\antigravity\scratch\my-portfolio>
```

**Sesudah jalankan openclaude:**
```
>
```

**⚠️ Ini adalah tanda bahwa Anda sudah MASUK ke OpenClaude!**

---

## STEP 6: Ketik Prompt

**Sekarang Anda bisa ketik prompt.**

Ketik:
```
@Plan I want to build a ticket booking system using Laravel
```

**JANGAN copy super panjang, cukup simple seperti di atas.**

Press Enter.

---

## STEP 7: Agent Akan Respond

Anda akan melihat agent mulai generate response:

```
> @Plan I want to build a ticket booking system using Laravel

I'll help you design a comprehensive ticket booking system for tourism...

[Agent akan generate architecture, database schema, folder structure, etc.]
```

---

## 🎬 FULL SESSION EXAMPLE

Lihat complete flow seperti ini:

```
┌─────────────────────────────────────────────────────┐
│ PS C:\Users\lenovo\...\.my-portfolio>               │
│ $ cd C:\Users\lenovo\...\.my-portfolio              │
│                                                      │
│ PS C:\Users\lenovo\...\.my-portfolio>               │
│ $ openclaude                                         │
│                                                      │
│ ✨ Any model. Every tool. Zero limits. ✨           │
│                                                      │
│ Provider: Anthropic                                 │
│ Model: claude-sonnet-4-6                            │
│ Endpoint: https://api.anthropic.com                │
│                                                      │
│ ● cloud       Ready - type /help to begin           │
│                                                      │
│ openclaude v0.14.0                                  │
│ >                    ← PROMPT SIAP!                │
│                                                      │
│ @Plan I want to build a ticket booking system      │
│                                                      │
│ I'll help you design a comprehensive ticket booking│
│ system for tourism using Laravel...                │
│                                                      │
│ [Agent response...]                                 │
└─────────────────────────────────────────────────────┘
```

---

## ❌ TROUBLESHOOTING: Jika Ada Error

### Error 1: "openclaude is not recognized"

**Solusi:**
1. Buka terminal baru (close dan open lagi)
2. Ketik: `openclaude`

### Error 2: "Unexpected token '@' in expression"

**Solusi:**
- Anda mengetik `@Plan` sebelum `>` prompt muncul
- Tunggu sampai prompt berubah dari `PS C:\...>` menjadi `>`
- Baru ketik prompt

### Error 3: API key error

**Solusi:**
1. Jalankan: `type .openclaude.json`
2. Pastikan ada API key yang valid
3. Jika tidak ada, edit file dengan API key Anda

---

## 🎯 CHECKLIST SEBELUM MULAI

- [ ] Terminal sudah terbuka
- [ ] Sudah cd ke project folder (`...my-portfolio`)
- [ ] Sudah jalankan `openclaude`
- [ ] Melihat prompt `>`
- [ ] Siap ketik prompt

---

## 🚀 LANGKAH BERIKUTNYA (SETELAH @Plan)

Setelah agent respond dengan architecture, Anda bisa ketik:

### Step 2: Database Setup
```
@Code Generate Laravel database migrations untuk:
- users table
- destinations table
- trips table
- bookings table
- payments table
```

### Step 3: Models
```
@Code Create Laravel models dengan relationships
```

### Step 4: Controllers
```
@Code Create BookingController
```

**... dan seterusnya**

---

## 📝 TIPS EMAS

1. **Selalu tunggu prompt `>` sebelum ketik**
2. **Jika ragu, ketik `/help` untuk melihat commands**
3. **Untuk lihat agents, ketik `/agents`**
4. **Untuk switch agent, ketik `/select-agent Code`**
5. **Untuk exit OpenClaude, ketik `exit`**

---

## 📁 FILES YANG BERMANFAAT

Di project folder Anda:
- `READY_TO_BUILD.md` - Quick start guide
- `AGENT_QUICK_REFERENCE.md` - Command reference
- `LARAVEL_TICKET_BOOKING_PROMPTS.md` - All prompts untuk project ini

---

## ✨ SIAP?

Follow langkah di atas, dan Anda akan successfully:
1. ✅ Jalankan OpenClaude
2. ✅ Ketik prompt yang benar
3. ✅ Mulai build ticket booking system
4. ✅ Generate Laravel code dengan AI agents

**Let's go!** 🚀
