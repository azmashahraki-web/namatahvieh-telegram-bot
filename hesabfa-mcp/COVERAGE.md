# Hesabfa Paliz · 1.3.0

پیشوند همهٔ ابزارها `hesabfa_` است. سه ابزار محلی user_logs، user_logs_status و verify_write_access جداگانه حفظ شدند. تطبیق مسیرها با درخواست شبیه‌سازی‌شده انجام شده و به معنی تأیید عملیات واقعی نیست.

| مسیر رسمی | ابزار | نسخه | مجوز |
|---|---|---|---|
| [contact/get](https://hesabfa.com/help/api/Contact) | `contact` | قدیمی | خواندن |
| [contact/getById](https://hesabfa.com/help/api/Contact) | `contacts_by_id` | جدید | خواندن |
| [contact/getContacts](https://hesabfa.com/help/api/Contact) | `list_contacts` | قدیمی | خواندن |
| [contact/save](https://hesabfa.com/help/api/Contact) | `save_contact` | قدیمی | تأیید نوشتن |
| [contact/batchSave](https://hesabfa.com/help/api/Contact) | `batch_save_contacts` | جدید | تأیید نوشتن |
| [contact/delete](https://hesabfa.com/help/api/Contact) | `delete_contact` | قدیمی | تأیید حذف |
| [contact/getContactLink](https://hesabfa.com/help/api/Contact) | `contact_link` | جدید | تأیید نوشتن |
| [setting/SetChangeHook](https://hesabfa.com/help/api/Hook) | `set_change_hook` | جدید | تأیید نوشتن |
| [setting/SetChangeHook](https://hesabfa.com/help/api/Hook) | `remove_change_hook` | جدید | تأیید حذف |
| [setting/GetChangeHook](https://hesabfa.com/help/api/Hook) | `change_hooks` | جدید | خواندن |
| [invoice/get](https://hesabfa.com/help/api/Invoice) | `invoice` | قدیمی | خواندن |
| [invoice/getById](https://hesabfa.com/help/api/Invoice) | `invoices_by_id` | جدید | خواندن |
| [invoice/getInvoices](https://hesabfa.com/help/api/Invoice) | `list_invoices` | قدیمی | خواندن |
| [invoice/save](https://hesabfa.com/help/api/Invoice) | `save_invoice` | قدیمی | تأیید نوشتن |
| [invoice/delete](https://hesabfa.com/help/api/Invoice) | `delete_invoice` | قدیمی | تأیید حذف |
| [invoice/savePayment](https://hesabfa.com/help/api/Invoice) | `save_invoice_payment` | قدیمی | تأیید نوشتن |
| [invoice/getOnlineInvoiceUrl](https://hesabfa.com/help/api/Invoice) | `online_invoice_url` | جدید | تأیید نوشتن |
| [invoice/SaveWarehouseReceipt](https://hesabfa.com/help/api/Invoice) | `save_invoice_warehouse_receipt` | قدیمی | تأیید نوشتن |
| [invoice/changePaidStatus](https://hesabfa.com/help/api/Invoice) | `change_invoice_paid_status` | قدیمی | تأیید نوشتن |
| [invoice/changeSentStatus](https://hesabfa.com/help/api/Invoice) | `change_invoice_sent_status` | قدیمی | تأیید نوشتن |
| [item/get](https://hesabfa.com/help/api/Item) | `item` | قدیمی | خواندن |
| [item/getByBarcode](https://hesabfa.com/help/api/Item) | `item_by_barcode` | قدیمی | خواندن |
| [item/getById](https://hesabfa.com/help/api/Item) | `items_by_id` | جدید | خواندن |
| [item/getItems](https://hesabfa.com/help/api/Item) | `list_items` | قدیمی | خواندن |
| [item/save](https://hesabfa.com/help/api/Item) | `save_item` | قدیمی | تأیید نوشتن |
| [item/batchSave](https://hesabfa.com/help/api/Item) | `batch_save_items` | جدید | تأیید نوشتن |
| [item/delete](https://hesabfa.com/help/api/Item) | `delete_item` | قدیمی | تأیید حذف |
| [item/GetQuantity](https://hesabfa.com/help/api/Item) | `item_quantity` | قدیمی | خواندن |
| [item/GetQuantity2](https://hesabfa.com/help/api/Item) | `all_warehouse_quantities` | جدید | خواندن |
| [item/UpdateOpeningQuantity](https://hesabfa.com/help/api/Item) | `update_opening_quantity` | جدید | تأیید نوشتن |
| [receipt/get](https://hesabfa.com/help/api/ReceivePay) | `receipt` | جدید | خواندن |
| [receipt/GetById](https://hesabfa.com/help/api/ReceivePay) | `receipts_by_id` | جدید | خواندن |
| [receipt/getReceipts](https://hesabfa.com/help/api/ReceivePay) | `list_receipts` | جدید | خواندن |
| [receipt/getReceipts](https://hesabfa.com/help/api/ReceivePay) | `list_checks` | جدید | خواندن |
| [receipt/save](https://hesabfa.com/help/api/ReceivePay) | `save_receipt` | قدیمی | تأیید نوشتن |
| [receipt/delete](https://hesabfa.com/help/api/ReceivePay) | `delete_receipt` | قدیمی | تأیید حذف |
| [receipt/save2](https://hesabfa.com/help/api/ReceivePay) | `save_receipt_detailed` | قدیمی | تأیید نوشتن |
| [receipt/save2](https://hesabfa.com/help/api/ReceivePay) | `save_check_receipt` | جدید | تأیید نوشتن |
| [report/balanceSheet](https://hesabfa.com/help/api/Report) | `report_balance_sheet` | جدید | خواندن |
| [report/debtorsCreditors](https://hesabfa.com/help/api/Report) | `report_debtors_creditors` | جدید | خواندن |
| [report/inventory](https://hesabfa.com/help/api/Report) | `report_inventory` | جدید | خواندن |
| [report/profitandlossStatement](https://hesabfa.com/help/api/Report) | `report_profit_and_loss` | جدید | خواندن |
| [report/trialBalance](https://hesabfa.com/help/api/Report) | `report_trial_balance` | جدید | خواندن |
| [report/trialBalanceItems](https://hesabfa.com/help/api/Report) | `report_trial_balance_items` | جدید | خواندن |
| [report/bank](https://hesabfa.com/help/api/Report) | `report_bank` | جدید | خواندن |
| [report/cash](https://hesabfa.com/help/api/Report) | `report_cash` | جدید | خواندن |
| [report/pettyCash](https://hesabfa.com/help/api/Report) | `report_petty_cash` | جدید | خواندن |
| [report/journal](https://hesabfa.com/help/api/Report) | `report_journal` | جدید | خواندن |
| [setting/getChanges](https://hesabfa.com/help/api/Setting) | `changes` | جدید | خواندن |
| [setting/getFiscalYears](https://hesabfa.com/help/api/Setting) | `fiscal_years` | جدید | خواندن |
| [setting/getBanks](https://hesabfa.com/help/api/Setting) | `banks` | قدیمی | خواندن |
| [setting/getCashes](https://hesabfa.com/help/api/Setting) | `cashes` | جدید | خواندن |
| [setting/getPettyCashes](https://hesabfa.com/help/api/Setting) | `petty_cashes` | جدید | خواندن |
| [setting/GetCurrency](https://hesabfa.com/help/api/Setting) | `currency` | قدیمی | خواندن |
| [setting/getWarehouses](https://hesabfa.com/help/api/Setting) | `warehouses` | قدیمی | خواندن |
| [setting/getProductCategories](https://hesabfa.com/help/api/Setting) | `product_categories` | جدید | خواندن |
| [setting/getServiceCategories](https://hesabfa.com/help/api/Setting) | `service_categories` | جدید | خواندن |
| [setting/getContactCategories](https://hesabfa.com/help/api/Setting) | `contact_categories` | جدید | خواندن |
| [setting/getFiscalYear](https://hesabfa.com/help/api/Setting) | `fiscal_year` | قدیمی | خواندن |
| [setting/getProjects](https://hesabfa.com/help/api/Setting) | `projects` | قدیمی | خواندن |
| [setting/getSalesmen](https://hesabfa.com/help/api/Setting) | `salesmen` | قدیمی | خواندن |
| [setting/getCurrencyTable](https://hesabfa.com/help/api/Setting) | `currency_table` | جدید | خواندن |
| [setting/setCurrencyTable](https://hesabfa.com/help/api/Setting) | `set_currency_table` | جدید | تأیید نوشتن |
| [setting/getAccounts](https://hesabfa.com/help/api/Setting) | `accounts` | جدید | خواندن |
| [setting/getDefaultPriceList](https://hesabfa.com/help/api/Setting) | `default_price_list` | جدید | خواندن |
| [setting/getBusinessInfo](https://hesabfa.com/help/api/Setting) | `business_info` | قدیمی | خواندن |
| [warehouse/get](https://hesabfa.com/help/api/Warehouses) | `warehouse_receipt` | جدید | خواندن |
| [warehouse/GetById](https://hesabfa.com/help/api/Warehouses) | `warehouse_receipts_by_id` | جدید | خواندن |
| [warehouse/getReceipts](https://hesabfa.com/help/api/Warehouses) | `list_warehouse_receipts` | جدید | خواندن |
| [warehouse/save](https://hesabfa.com/help/api/Warehouses) | `save_warehouse_receipt` | قدیمی | تأیید نوشتن |
| [warehouse/delete](https://hesabfa.com/help/api/Warehouses) | `delete_warehouse_receipt` | قدیمی | تأیید حذف |
| [document/get](https://hesabfa.com/help/api/accounting-document) | `document` | جدید | خواندن |
| [document/save](https://hesabfa.com/help/api/accounting-document) | `save_document` | جدید | تأیید نوشتن |
| [document/getDocuments](https://hesabfa.com/help/api/accounting-document) | `list_documents` | جدید | خواندن |
| [document/delete](https://hesabfa.com/help/api/accounting-document) | `delete_document` | جدید | تأیید حذف |
| [bankTransfer/get](https://hesabfa.com/help/api/banktransfer) | `bank_transfer` | جدید | خواندن |
| [bankTransfer/getTransfers](https://hesabfa.com/help/api/banktransfer) | `list_bank_transfers` | جدید | خواندن |
| [bankTransfer/save](https://hesabfa.com/help/api/banktransfer) | `save_bank_transfer` | جدید | تأیید نوشتن |
| [bankTransfer/delete](https://hesabfa.com/help/api/banktransfer) | `delete_bank_transfer` | جدید | تأیید حذف |
| [disCountItem/get](https://hesabfa.com/help/api/discount) | `discount` | جدید | خواندن |
| [disCountItem/getById](https://hesabfa.com/help/api/discount) | `discounts_by_id` | جدید | خواندن |
| [disCountItem/getItems](https://hesabfa.com/help/api/discount) | `list_discounts` | جدید | خواندن |
| [disCountItem/save](https://hesabfa.com/help/api/discount) | `save_discount` | جدید | تأیید نوشتن |
| [disCountItem/batchSave](https://hesabfa.com/help/api/discount) | `batch_save_discounts` | جدید | تأیید نوشتن |
| [disCountItem/delete](https://hesabfa.com/help/api/discount) | `delete_discounts` | جدید | تأیید حذف |
| [inquiry/credit](https://hesabfa.com/help/api/inquiry) | `inquiry_credit` | جدید | خواندن |
| [inquiry/nationalIdentity](https://hesabfa.com/help/api/inquiry) | `inquiry_national_identity` | جدید | تأیید نوشتن |
| [inquiry/checkMobileAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_mobile_match` | جدید | تأیید نوشتن |
| [inquiry/checkCardAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_card_match` | جدید | تأیید نوشتن |
| [inquiry/checkIbanAndNationalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_iban_match` | جدید | تأیید نوشتن |
| [inquiry/iban](https://hesabfa.com/help/api/inquiry) | `inquiry_iban` | جدید | تأیید نوشتن |
| [inquiry/card](https://hesabfa.com/help/api/inquiry) | `inquiry_card` | جدید | تأیید نوشتن |
| [inquiry/cardToIban](https://hesabfa.com/help/api/inquiry) | `inquiry_card_to_iban` | جدید | تأیید نوشتن |
| [inquiry/accountToIBAN](https://hesabfa.com/help/api/inquiry) | `inquiry_account_to_iban` | جدید | تأیید نوشتن |
| [inquiry/postalCode](https://hesabfa.com/help/api/inquiry) | `inquiry_postal_code` | جدید | تأیید نوشتن |
