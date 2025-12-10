# 🔍 Penjelasan Cara Kerja Currency Input

## 📝 **Alur Kerja `formatCurrencyInput`**

### **Step 1: Initial State**
```javascript
// State awal
data.jumlah_default = '1000000'  // String kosong atau angka murni
```

### **Step 2: Display di Input (value)**
```tsx
value={formatCurrencyInput(data.jumlah_default)}
```

**Proses:**
1. `formatCurrencyInput('1000000')`
2. `cleanValue = '1000000'.replace(/\D/g, '')` → `'1000000'`
3. `formatRupiah('1000000')` → `'1.000.000'`
4. **Yang ditampilkan:** `1.000.000`

### **Step 3: User Mengetik (onChange)**
```tsx
onChange={(e) => setData('jumlah_default', e.target.value.replace(/\D/g, ''))}
```

**Contoh user mengetik "1.500.000":**
1. `e.target.value` = `'1.500.000'` (yang user ketik)
2. `e.target.value.replace(/\D/g, '')` = `'1500000'` (hapus non-digit)
3. `setData('jumlah_default', '1500000')` (simpan angka murni)

### **Step 4: Re-render**
1. State berubah: `data.jumlah_default = '1500000'`
2. Input value: `formatCurrencyInput('1500000')` → `'1.500.000'`
3. **Yang ditampilkan:** `1.500.000`

### **Step 5: Submit ke Controller**
```javascript
// Data yang dikirim ke backend
{
    jumlah_default: '1500000'  // ✅ Angka murni tanpa titik!
}
```

## 🎯 **Kenapa Titik Tidak Ikut Terkirim?**

### **Penyebab Utama:**
```tsx
onChange={(e) => setData('jumlah_default', e.target.value.replace(/\D/g, ''))}
                                            //  ^^^^^^^^^^^^^^^^^^^
                                            // Bagian ini yang "membersihkan" titik!
```

### **Breakdown Regex `/\D/g`:**
- `/\D/g` = Regular expression untuk mencari semua non-digit
- `\D` = Karakter selain angka (0-9)
- `g` = Global flag (semua occurrence)

**Contoh:**
```javascript
'1.500.000'.replace(/\D/g, '')  // → '1500000'
'Rp 2.500'.replace(/\D/g, '')  // → '2500'
'1,500.75'.replace(/\D/g, '')  // → '150075'
```

## 🔄 **Siklus Lengkap:**

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   User Types:   │    │   onChange:      │    │   State Saved:  │
│   "1.500.000"   │ ──▶│   Remove /\D/g   │ ──▶│   "1500000"     │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         ▲                                               │
         │               ┌──────────────────┐            │
         └───────────────│   Display:       │◀───────────┘
                         │   "1.500.000"    │
                         └──────────────────┘
```

## 🎨 **Keuntungan Pattern Ini:**

### **✅ User Experience:**
- User melihat format yang mudah dibaca: `1.500.000`
- Bisa copy-paste angka dengan format apapun
- Real-time formatting saat mengetik

### **✅ Data Integrity:**
- Backend menerima angka murni: `1500000`
- Mudah validasi dan kalkulasi
- Tidak perlu parsing di backend

### **✅ Flexibility:**
- Bisa terima input format apapun: `1.500.000`, `1500000`, `1,500,000`
- Otomatis clean dan format

## 🧪 **Test Case:**

| Input User | After replace(/\D/g, '') | State Stored | Display |
|------------|-------------------------|--------------|---------|
| `1000000` | `1000000` | `1000000` | `1.000.000` |
| `1.500.000` | `1500000` | `1500000` | `1.500.000` |
| `Rp 2.500` | `2500` | `2500` | `2.500` |
| `1,500.75` | `150075` | `150075` | `150.075` |
| `abc123def` | `123` | `123` | `123` |

## 💡 **Best Practice:**

Ini adalah pattern yang umum digunakan untuk:
- ✅ Currency inputs
- ✅ Phone number inputs  
- ✅ Credit card inputs
- ✅ Any formatted numeric inputs

**Prinsip:** "Store raw, display formatted"
