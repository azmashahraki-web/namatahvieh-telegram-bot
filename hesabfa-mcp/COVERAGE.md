# Hesabfa Paliz · 1.3.2

پیشوند همهٔ ابزارها `hesabfa_` است. سه ابزار محلی user_logs، user_logs_status و verify_write_access جداگانه حفظ شدند. تطبیق مسیرها با درخواست شبیه‌سازی‌شده انجام شده و به معنی تأیید عملیات واقعی نیست.

| مسیر رسمی | ابزار | نسخه | مجوز | آزمون |
|---|---|---|---|---|
| [contact/get](https://hesabfa.com/help/api/Contact) | `contact` | قدیمی | خواندن | پاسخ واقعی موفق |
| [contact/getById](https://hesabfa.com/help/api/Contact) | `contacts_by_id` | جدید | خواندن | پاسخ واقعی موفق |
| [contact/getContacts](https://hesabfa.com/help/api/Contact) | `list_contacts` | قدیمی | خواندن | پاسخ واقعی موفق |
| [contact/save](https://hesabfa.com/help/api/Contact) | `save_contact` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [contact/batchSave](https://hesabfa.com/help/api/Contact) | `batch_save_contacts` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [contact/delete](https://hesabfa.com/help/api/Contact) | `delete_contact` | قدیمی | تأیید حذف | فقط شبیه‌سازی |
| [contact/getContactLink](https://hesabfa.com/help/api/Contact) | `contact_link` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [setting/SetChangeHook](https://hesabfa.com/help/api/Hook) | `set_change_hook` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [setting/SetChangeHook](https://hesabfa.com/help/api/Hook) | `remove_change_hook` | جدید | تأیید حذف | فقط شبیه‌سازی |
| [setting/GetChangeHook](https://hesabfa.com/help/api/Hook) | `change_hooks` | جدید | خواندن | پاسخ واقعی موفق |
| [invoice/get](https://hesabfa.com/help/api/Invoice) | `invoice` | قدیمی | خواندن | پاسخ واقعی موفق |
| [invoice/getById](https://hesabfa.com/help/api/Invoice) | `invoices_by_id` | جدید | خواندن | پاسخ واقعی موفق |
| [invoice/getInvoices](https://hesabfa.com/help/api/Invoice) | `list_invoices` | قدیمی | خواندن | پاسخ واقعی موفق |
| [invoice/save](https://hesabfa.com/help/api/Invoice) | `save_invoice` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [invoice/delete](https://hesabfa.com/help/api/Invoice) | `delete_invoice` | قدیمی | تأیید حذف | فقط شبیه‌سازی |
| [invoice/savePayment](https://hesabfa.com/help/api/Invoice) | `save_invoice_payment` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [invoice/getOnlineInvoiceUrl](https://hesabfa.com/help/api/Invoice) | `online_invoice_url` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [invoice/SaveWarehouseReceipt](https://hesabfa.com/help/api/Invoice) | `save_invoice_warehouse_receipt` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [invoice/changePaidStatus](https://hesabfa.com/help/api/Invoice) | `change_invoice_paid_status` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [invoice/changeSentStatus](https://hesabfa.com/help/api/Invoice) | `change_invoice_sent_status` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [item/get](https://hesabfa.com/help/api/Item) | `item` | قدیمی | خواندن | پاسخ واقعی موفق |
| [item/getByBarcode](https://hesabfa.com/help/api/Item) | `item_by_barcode` | قدیمی | خواندن | پاسخ واقعی موفق |
| [item/getById](https://hesabfa.com/help/api/Item) | `items_by_id` | جدید | خواندن | پاسخ واقعی موفق |
| [item/getItems](https://hesabfa.com/help/api/Item) | `list_items` | قدیمی | خواندن | پاسخ واقعی موفق |
| [item/save](https://hesabfa.com/help/api/Item) | `save_item` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [item/batchSave](https://hesabfa.com/help/api/Item) | `batch_save_items` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [item/delete](https://hesabfa.com/help/api/Item) | `delete_item` | قدیمی | تأیید حذف | فقط شبیه‌سازی |
| [item/GetQuantity](https://hesabfa.com/help/api/Item) | `item_quantity` | قدیمی | خواندن | پاسخ واقعی موفق |
| [item/GetQuantity2](https://hesabfa.com/help/api/Item) | `all_warehouse_quantities` | جدید | خواندن | پاسخ واقعی موفق |
| [item/UpdateOpeningQuantity](https://hesabfa.com/help/api/Item) | `update_opening_quantity` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [receipt/get](https://hesabfa.com/help/api/ReceivePay) | `receipt` | جدید | خواندن | پاسخ واقعی موفق |
| [receipt/GetById](https://hesabfa.com/help/api/ReceivePay) | `receipts_by_id` | جدید | خواندن | پاسخ واقعی موفق |
| [receipt/getReceipts](https://hesabfa.com/help/api/ReceivePay) | `list_receipts` | جدید | خواندن | پاسخ واقعی موفق |
| [receipt/getReceipts](https://hesabfa.com/help/api/ReceivePay) | `list_checks` | جدید | خواندن | پاسخ واقعی موفق |
| [receipt/save](https://hesabfa.com/help/api/ReceivePay) | `save_receipt` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [receipt/delete](https://hesabfa.com/help/api/ReceivePay) | `delete_receipt` | قدیمی | تأیید حذف | فقط شبیه‌سازی |
| [receipt/save2](https://hesabfa.com/help/api/ReceivePay) | `save_receipt_detailed` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [receipt/save2](https://hesabfa.com/help/api/ReceivePay) | `save_check_receipt` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [report/balanceSheet](https://hesabfa.com/help/api/Report) | `report_balance_sheet` | جدید | خواندن | پاسخ واقعی موفق |
| [report/debtorsCreditors](https://hesabfa.com/help/api/Report) | `report_debtors_creditors` | جدید | خواندن | پاسخ واقعی موفق |
| [report/inventory](https://hesabfa.com/help/api/Report) | `report_inventory` | جدید | خواندن | پاسخ واقعی موفق |
| [report/profitandlossStatement](https://hesabfa.com/help/api/Report) | `report_profit_and_loss` | جدید | خواندن | پاسخ واقعی موفق |
| [report/trialBalance](https://hesabfa.com/help/api/Report) | `report_trial_balance` | جدید | خواندن | پاسخ واقعی موفق |
| [report/trialBalanceItems](https://hesabfa.com/help/api/Report) | `report_trial_balance_items` | جدید | خواندن | پاسخ واقعی موفق |
| [report/bank](https://hesabfa.com/help/api/Report) | `report_bank` | جدید | خواندن | پاسخ واقعی موفق |
| [report/cash](https://hesabfa.com/help/api/Report) | `report_cash` | جدید | خواندن | پاسخ واقعی موفق |
| [report/pettyCash](https://hesabfa.com/help/api/Report) | `report_petty_cash` | جدید | خواندن | بدون نمونهٔ قابل آزمون |
| [report/journal](https://hesabfa.com/help/api/Report) | `report_journal` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getChanges](https://hesabfa.com/help/api/Setting) | `changes` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getFiscalYears](https://hesabfa.com/help/api/Setting) | `fiscal_years` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getBanks](https://hesabfa.com/help/api/Setting) | `banks` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getCashes](https://hesabfa.com/help/api/Setting) | `cashes` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getPettyCashes](https://hesabfa.com/help/api/Setting) | `petty_cashes` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/GetCurrency](https://hesabfa.com/help/api/Setting) | `currency` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getWarehouses](https://hesabfa.com/help/api/Setting) | `warehouses` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getProductCategories](https://hesabfa.com/help/api/Setting) | `product_categories` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getServiceCategories](https://hesabfa.com/help/api/Setting) | `service_categories` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getContactCategories](https://hesabfa.com/help/api/Setting) | `contact_categories` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getFiscalYear](https://hesabfa.com/help/api/Setting) | `fiscal_year` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getProjects](https://hesabfa.com/help/api/Setting) | `projects` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getSalesmen](https://hesabfa.com/help/api/Setting) | `salesmen` | قدیمی | خواندن | پاسخ واقعی موفق |
| [setting/getCurrencyTable](https://hesabfa.com/help/api/Setting) | `currency_table` | جدید | خواندن | خطای ۱۹۹، حساب تک‌ارزی |
| [setting/setCurrencyTable](https://hesabfa.com/help/api/Setting) | `set_currency_table` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [setting/getAccounts](https://hesabfa.com/help/api/Setting) | `accounts` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getDefaultPriceList](https://hesabfa.com/help/api/Setting) | `default_price_list` | جدید | خواندن | پاسخ واقعی موفق |
| [setting/getBusinessInfo](https://hesabfa.com/help/api/Setting) | `business_info` | قدیمی | خواندن | پاسخ واقعی موفق |
| [warehouse/get](https://hesabfa.com/help/api/Warehouses) | `warehouse_receipt` | جدید | خواندن | پاسخ واقعی موفق |
| [warehouse/GetById](https://hesabfa.com/help/api/Warehouses) | `warehouse_receipts_by_id` | جدید | خواندن | پاسخ واقعی موفق |
| [warehouse/getReceipts](https://hesabfa.com/help/api/Warehouses) | `list_warehouse_receipts` | جدید | خواندن | پاسخ واقعی موفق |
| [warehouse/save](https://hesabfa.com/help/api/Warehouses) | `save_warehouse_receipt` | قدیمی | تأیید نوشتن | فقط شبیه‌سازی |
| [warehouse/delete](https://hesabfa.com/help/api/Warehouses) | `delete_warehouse_receipt` | قدیمی | تأیید حذف | فقط شبیه‌سازی |
| [document/get](https://hesabfa.com/help/api/accounting-document) | `document` | جدید | خواندن | پاسخ واقعی موفق |
| [document/save](https://hesabfa.com/help/api/accounting-document) | `save_document` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [document/getDocuments](https://hesabfa.com/help/api/accounting-document) | `list_documents` | جدید | خواندن | پاسخ واقعی موفق |
| [document/delete](https://hesabfa.com/help/api/accounting-document) | `delete_document` | جدید | تأیید حذف | فقط شبیه‌سازی |
| [bankTransfer/get](https://hesabfa.com/help/api/banktransfer) | `bank_transfer` | جدید | خواندن | بدون نمونهٔ قابل آزمون |
| [bankTransfer/getTransfers](https://hesabfa.com/help/api/banktransfer) | `list_bank_transfers` | جدید | خواندن | پاسخ واقعی موفق |
| [bankTransfer/save](https://hesabfa.com/help/api/banktransfer) | `save_bank_transfer` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [bankTransfer/delete](https://hesabfa.com/help/api/banktransfer) | `delete_bank_transfer` | جدید | تأیید حذف | فقط شبیه‌سازی |
| [disCountItem/get](https://hesabfa.com/help/api/discount) | `discount` | جدید | خواندن | پاسخ واقعی موفق |
| [disCountItem/getById](https://hesabfa.com/help/api/discount) | `discounts_by_id` | جدید | خواندن | بدون نمونهٔ قابل آزمون |
| [disCountItem/getItems](https://hesabfa.com/help/api/discount) | `list_discounts` | جدید | خواندن | پاسخ واقعی موفق |
| [disCountItem/save](https://hesabfa.com/help/api/discount) | `save_discount` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [disCountItem/batchSave](https://hesabfa.com/help/api/discount) | `batch_save_discounts` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [disCountItem/delete](https://hesabfa.com/help/api/discount) | `delete_discounts` | جدید | تأیید حذف | فقط شبیه‌سازی |
| [inquiry/credit](https://hesabfa.com/help/api/inquiry) | `inquiry_credit` | جدید | خواندن | پاسخ واقعی موفق |
| [inquiry/nationalIdentity](https://hesabfa.com/help/api/inquiry) | `inquiry_national_identity` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/checkMobileAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_mobile_match` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/checkCardAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_card_match` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/checkIbanAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_iban_match` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/iban](https://hesabfa.com/help/api/inquiry) | `inquiry_iban` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/card](https://hesabfa.com/help/api/inquiry) | `inquiry_card` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/cardToIban](https://hesabfa.com/help/api/inquiry) | `inquiry_card_to_iban` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/accountToIBAN](https://hesabfa.com/help/api/inquiry) | `inquiry_account_to_iban` | جدید | تأیید نوشتن | فقط شبیه‌سازی |
| [inquiry/postalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_postal_code` | جدید | تأیید نوشتن | فقط شبیه‌سازی |

## بررسی ۲۹ آذر ۱۴۰۵

۵۱ ابزار مبتنی بر ۵۰ مسیر در آزمون‌های خواندن از حساب پالیز پاسخ موفق داشتند. موفقیت پاسخ به معنی وجود ردیف، تطبیق مبالغ یا صحت حسابداری نیست. فهرست چک‌ها همان تراکنش‌های رسید است. در مستندات متد مستقلی برای وصول و برگشت چک یافت نشد.

برای ۴۰ ابزار دارای شرط نوشتن، مسیر و رد مجوز فقط‌خواندنی با سرویس شبیه‌سازی‌شده بررسی شد. هیچ تغییر حسابداری و استعلام هزینه‌داری انجام نشد. برای مشاهدهٔ لاگ کاربران، نشست جداگانه با خطای ۴۰۱ روبه‌رو است.
