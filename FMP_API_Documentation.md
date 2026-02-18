# Documentation Complète de l'API Financial Modeling Prep

## Introduction

Cette documentation répertorie tous les **258 endpoints** disponibles de l'API Financial Modeling Prep avec leurs paramètres de requête respectifs.

### Authentification

Pour autoriser vos requêtes, ajoutez **?apikey=YOUR_API_KEY** à la fin de chaque requête.

**Note :** Lorsque vous ajoutez la clé API à vos requêtes, assurez-vous d'utiliser **&apikey=** si d'autres paramètres de requête existent déjà dans l'endpoint.

---

## Table des Matières

1. [Easily find the ticker symbol of any stock with the FMP Stock Symbol Search API. Search by symbol across multiple global markets.](#1-easily-find-the-ticker-symbol-of-any-stock-with-the-fmp-stock-symbol-search-api.-search-by-symbol-across-multiple-global-markets.)
2. [Search for ticker symbols, company names, and exchange details for equity securities and ETFs listed on various exchanges with the FMP Name Search API. This endpoint is useful for retrieving ticker symbols when you know the full or partial company or asset name but not the symbol identifier.](#2-search-for-ticker-symbols,-company-names,-and-exchange-details-for-equity-securities-and-etfs-listed-on-various-exchanges-with-the-fmp-name-search-api.-this-endpoint-is-useful-for-retrieving-ticker-symbols-when-you-know-the-full-or-partial-company-or-asset-name-but-not-the-symbol-identifier.)
3. [Easily retrieve the Central Index Key (CIK) for publicly traded companies with the FMP CIK API. Access unique identifiers needed for SEC filings and regulatory documents for a streamlined compliance and financial analysis process.](#3-easily-retrieve-the-central-index-key-(cik)-for-publicly-traded-companies-with-the-fmp-cik-api.-access-unique-identifiers-needed-for-sec-filings-and-regulatory-documents-for-a-streamlined-compliance-and-financial-analysis-process.)
4. [Easily search and retrieve financial securities information by CUSIP number using the FMP CUSIP API. Find key details such as company name, stock symbol, and market capitalization associated with the CUSIP.](#4-easily-search-and-retrieve-financial-securities-information-by-cusip-number-using-the-fmp-cusip-api.-find-key-details-such-as-company-name,-stock-symbol,-and-market-capitalization-associated-with-the-cusip.)
5. [Easily search and retrieve the International Securities Identification Number (ISIN) for financial securities using the FMP ISIN API. Find key details such as company name, stock symbol, and market capitalization associated with the ISIN.](#5-easily-search-and-retrieve-the-international-securities-identification-number-(isin)-for-financial-securities-using-the-fmp-isin-api.-find-key-details-such-as-company-name,-stock-symbol,-and-market-capitalization-associated-with-the-isin.)
6. [Discover stocks that align with your investment strategy using the FMP Stock Screener API. Filter stocks based on market cap, price, volume, beta, sector, country, and more to identify the best opportunities.](#6-discover-stocks-that-align-with-your-investment-strategy-using-the-fmp-stock-screener-api.-filter-stocks-based-on-market-cap,-price,-volume,-beta,-sector,-country,-and-more-to-identify-the-best-opportunities.)
7. [Search across multiple public exchanges to find where a given stock symbol is listed using the FMP Exchange Variants API. This allows users to quickly identify all the exchanges where a security is actively traded.](#7-search-across-multiple-public-exchanges-to-find-where-a-given-stock-symbol-is-listed-using-the-fmp-exchange-variants-api.-this-allows-users-to-quickly-identify-all-the-exchanges-where-a-security-is-actively-traded.)
8. [Easily retrieve a comprehensive list of financial symbols with the FMP Company Symbols List API. Access a broad range of stock symbols and other tradable financial instruments from various global exchanges, helping you explore the full range of available securities.](#8-easily-retrieve-a-comprehensive-list-of-financial-symbols-with-the-fmp-company-symbols-list-api.-access-a-broad-range-of-stock-symbols-and-other-tradable-financial-instruments-from-various-global-exchanges,-helping-you-explore-the-full-range-of-available-securities.)
9. [Access a comprehensive list of companies with available financial statements through the FMP Financial Statement Symbols List API. Find companies listed on major global exchanges and obtain up-to-date financial data including income statements, balance sheets, and cash flow statements, are provided.](#9-access-a-comprehensive-list-of-companies-with-available-financial-statements-through-the-fmp-financial-statement-symbols-list-api.-find-companies-listed-on-major-global-exchanges-and-obtain-up-to-date-financial-data-including-income-statements,-balance-sheets,-and-cash-flow-statements,-are-provided.)
10. [Access a comprehensive database of CIK (Central Index Key) numbers for SEC-registered entities with the FMP CIK List API. This endpoint is essential for businesses, financial professionals, and individuals who need quick access to CIK numbers for regulatory compliance, financial transactions, and investment research.](#10-access-a-comprehensive-database-of-cik-(central-index-key)-numbers-for-sec-registered-entities-with-the-fmp-cik-list-api.-this-endpoint-is-essential-for-businesses,-financial-professionals,-and-individuals-who-need-quick-access-to-cik-numbers-for-regulatory-compliance,-financial-transactions,-and-investment-research.)
11. [Stay informed about the latest stock symbol changes with the FMP Stock Symbol Changes API. Track changes due to mergers, acquisitions, stock splits, and name changes to ensure accurate trading and analysis.](#11-stay-informed-about-the-latest-stock-symbol-changes-with-the-fmp-stock-symbol-changes-api.-track-changes-due-to-mergers,-acquisitions,-stock-splits,-and-name-changes-to-ensure-accurate-trading-and-analysis.)
12. [Quickly find ticker symbols and company names for Exchange Traded Funds (ETFs) using the FMP ETF Symbol Search API. This tool simplifies identifying specific ETFs by their name or ticker.](#12-quickly-find-ticker-symbols-and-company-names-for-exchange-traded-funds-(etfs)-using-the-fmp-etf-symbol-search-api.-this-tool-simplifies-identifying-specific-etfs-by-their-name-or-ticker.)
13. [List all actively trading companies and financial instruments with the FMP Actively Trading List API. This endpoint allows users to filter and display securities that are currently being traded on public exchanges, ensuring you access real-time market activity.](#13-list-all-actively-trading-companies-and-financial-instruments-with-the-fmp-actively-trading-list-api.-this-endpoint-allows-users-to-filter-and-display-securities-that-are-currently-being-traded-on-public-exchanges,-ensuring-you-access-real-time-market-activity.)
14. [Access available earnings transcripts for companies with the FMP Earnings Transcript List API. Retrieve a list of companies with earnings transcripts, along with the total number of transcripts available for each company.](#14-access-available-earnings-transcripts-for-companies-with-the-fmp-earnings-transcript-list-api.-retrieve-a-list-of-companies-with-earnings-transcripts,-along-with-the-total-number-of-transcripts-available-for-each-company.)
15. [Access a complete list of supported stock exchanges using the FMP Available Exchanges API. This API provides a comprehensive overview of global stock exchanges, allowing users to identify where securities are traded and filter data by specific exchanges for further analysis.](#15-access-a-complete-list-of-supported-stock-exchanges-using-the-fmp-available-exchanges-api.-this-api-provides-a-comprehensive-overview-of-global-stock-exchanges,-allowing-users-to-identify-where-securities-are-traded-and-filter-data-by-specific-exchanges-for-further-analysis.)
16. [Access a complete list of industry sectors using the FMP Available Sectors API. This API helps users categorize and filter companies based on their respective sectors, enabling deeper analysis and more focused queries across different industries.](#16-access-a-complete-list-of-industry-sectors-using-the-fmp-available-sectors-api.-this-api-helps-users-categorize-and-filter-companies-based-on-their-respective-sectors,-enabling-deeper-analysis-and-more-focused-queries-across-different-industries.)
17. [Access a comprehensive list of industries where stock symbols are available using the FMP Available Industries API. This API helps users filter and categorize companies based on their industry for more focused research and analysis.](#17-access-a-comprehensive-list-of-industries-where-stock-symbols-are-available-using-the-fmp-available-industries-api.-this-api-helps-users-filter-and-categorize-companies-based-on-their-industry-for-more-focused-research-and-analysis.)
18. [Access a comprehensive list of countries where stock symbols are available with the FMP Available Countries API. This API enables users to filter and analyze stock symbols based on the country of origin or the primary market where the securities are traded.](#18-access-a-comprehensive-list-of-countries-where-stock-symbols-are-available-with-the-fmp-available-countries-api.-this-api-enables-users-to-filter-and-analyze-stock-symbols-based-on-the-country-of-origin-or-the-primary-market-where-the-securities-are-traded.)
19. [Access detailed company profile data with the FMP Company Profile Data API. This API provides key financial and operational information for a specific stock symbol, including the company's market capitalization, stock price, industry, and much more.](#19-access-detailed-company-profile-data-with-the-fmp-company-profile-data-api.-this-api-provides-key-financial-and-operational-information-for-a-specific-stock-symbol,-including-the-company's-market-capitalization,-stock-price,-industry,-and-much-more.)
20. [Retrieve detailed company profile data by CIK (Central Index Key) with the FMP Company Profile by CIK API. This API allows users to search for companies using their unique CIK identifier and access a full range of company data, including stock price, market capitalization, industry, and much more.](#20-retrieve-detailed-company-profile-data-by-cik-(central-index-key)-with-the-fmp-company-profile-by-cik-api.-this-api-allows-users-to-search-for-companies-using-their-unique-cik-identifier-and-access-a-full-range-of-company-data,-including-stock-price,-market-capitalization,-industry,-and-much-more.)
21. [Retrieve detailed information about company-issued notes with the FMP Company Notes API. Access essential data such as CIK number, stock symbol, note title, and the exchange where the notes are listed.](#21-retrieve-detailed-information-about-company-issued-notes-with-the-fmp-company-notes-api.-access-essential-data-such-as-cik-number,-stock-symbol,-note-title,-and-the-exchange-where-the-notes-are-listed.)
22. [Identify and compare companies within the same sector and market capitalization range using the FMP Stock Peer Comparison API. Gain insights into how a company stacks up against its peers on the same exchange.](#22-identify-and-compare-companies-within-the-same-sector-and-market-capitalization-range-using-the-fmp-stock-peer-comparison-api.-gain-insights-into-how-a-company-stacks-up-against-its-peers-on-the-same-exchange.)
23. [Stay informed with the FMP Delisted Companies API. Access a comprehensive list of companies that have been delisted from US exchanges to avoid trading in risky stocks and identify potential financial troubles.](#23-stay-informed-with-the-fmp-delisted-companies-api.-access-a-comprehensive-list-of-companies-that-have-been-delisted-from-us-exchanges-to-avoid-trading-in-risky-stocks-and-identify-potential-financial-troubles.)
24. [Retrieve detailed workforce information for companies, including employee count, reporting period, and filing date. The FMP Company Employee Count API also provides direct links to official SEC documents for further verification and in-depth research.](#24-retrieve-detailed-workforce-information-for-companies,-including-employee-count,-reporting-period,-and-filing-date.-the-fmp-company-employee-count-api-also-provides-direct-links-to-official-sec-documents-for-further-verification-and-in-depth-research.)
25. [Access historical employee count data for a company based on specific reporting periods. The FMP Company Historical Employee Count API provides insights into how a company’s workforce has evolved over time, allowing users to analyze growth trends and operational changes.](#25-access-historical-employee-count-data-for-a-company-based-on-specific-reporting-periods.-the-fmp-company-historical-employee-count-api-provides-insights-into-how-a-company’s-workforce-has-evolved-over-time,-allowing-users-to-analyze-growth-trends-and-operational-changes.)
26. [Retrieve the market capitalization for a specific company on any given date using the FMP Company Market Capitalization API. This API provides essential data to assess the size and value of a company in the stock market, helping users gauge its overall market standing.](#26-retrieve-the-market-capitalization-for-a-specific-company-on-any-given-date-using-the-fmp-company-market-capitalization-api.-this-api-provides-essential-data-to-assess-the-size-and-value-of-a-company-in-the-stock-market,-helping-users-gauge-its-overall-market-standing.)
27. [Retrieve market capitalization data for multiple companies in a single request with the FMP Batch Market Capitalization API. This API allows users to compare the market size of various companies simultaneously, streamlining the analysis of company valuations.](#27-retrieve-market-capitalization-data-for-multiple-companies-in-a-single-request-with-the-fmp-batch-market-capitalization-api.-this-api-allows-users-to-compare-the-market-size-of-various-companies-simultaneously,-streamlining-the-analysis-of-company-valuations.)
28. [Access historical market capitalization data for a company using the FMP Historical Market Capitalization API. This API helps track the changes in market value over time, enabling long-term assessments of a company's growth or decline.](#28-access-historical-market-capitalization-data-for-a-company-using-the-fmp-historical-market-capitalization-api.-this-api-helps-track-the-changes-in-market-value-over-time,-enabling-long-term-assessments-of-a-company's-growth-or-decline.)
29. [Understand the liquidity and volatility of a stock with the FMP Company Share Float and Liquidity API. Access the total number of publicly traded shares for any company to make informed investment decisions.](#29-understand-the-liquidity-and-volatility-of-a-stock-with-the-fmp-company-share-float-and-liquidity-api.-access-the-total-number-of-publicly-traded-shares-for-any-company-to-make-informed-investment-decisions.)
30. [Access comprehensive shares float data for all available companies with the FMP All Shares Float API. Retrieve critical information such as free float, float shares, and outstanding shares to analyze liquidity across a wide range of companies.](#30-access-comprehensive-shares-float-data-for-all-available-companies-with-the-fmp-all-shares-float-api.-retrieve-critical-information-such-as-free-float,-float-shares,-and-outstanding-shares-to-analyze-liquidity-across-a-wide-range-of-companies.)
31. [Access real-time data on the latest mergers and acquisitions with the FMP Latest Mergers and Acquisitions API. This API provides key information such as the transaction date, company names, and links to detailed filing information for further analysis.](#31-access-real-time-data-on-the-latest-mergers-and-acquisitions-with-the-fmp-latest-mergers-and-acquisitions-api.-this-api-provides-key-information-such-as-the-transaction-date,-company-names,-and-links-to-detailed-filing-information-for-further-analysis.)
32. [Search for specific mergers and acquisitions data with the FMP Search Mergers and Acquisitions API. Retrieve detailed information on M&A activity, including acquiring and targeted companies, transaction dates, and links to official SEC filings.](#32-search-for-specific-mergers-and-acquisitions-data-with-the-fmp-search-mergers-and-acquisitions-api.-retrieve-detailed-information-on-manda-activity,-including-acquiring-and-targeted-companies,-transaction-dates,-and-links-to-official-sec-filings.)
33. [Retrieve detailed information on company executives with the FMP Company Executives API. This API provides essential data about key executives, including their name, title, compensation, and other demographic details such as gender and year of birth.](#33-retrieve-detailed-information-on-company-executives-with-the-fmp-company-executives-api.-this-api-provides-essential-data-about-key-executives,-including-their-name,-title,-compensation,-and-other-demographic-details-such-as-gender-and-year-of-birth.)
34. [Retrieve comprehensive compensation data for company executives with the FMP Executive Compensation API. This API provides detailed information on salaries, stock awards, total compensation, and other relevant financial data, including filing details and links to official documents.](#34-retrieve-comprehensive-compensation-data-for-company-executives-with-the-fmp-executive-compensation-api.-this-api-provides-detailed-information-on-salaries,-stock-awards,-total-compensation,-and-other-relevant-financial-data,-including-filing-details-and-links-to-official-documents.)
35. [Gain access to average executive compensation data across various industries with the FMP Executive Compensation Benchmark API. This API provides essential insights for comparing executive pay by industry, helping you understand compensation trends and benchmarks.](#35-gain-access-to-average-executive-compensation-data-across-various-industries-with-the-fmp-executive-compensation-benchmark-api.-this-api-provides-essential-insights-for-comparing-executive-pay-by-industry,-helping-you-understand-compensation-trends-and-benchmarks.)
36. [Access real-time stock quotes with the FMP Stock Quote API. Get up-to-the-minute prices, changes, and volume data for individual stocks.](#36-access-real-time-stock-quotes-with-the-fmp-stock-quote-api.-get-up-to-the-minute-prices,-changes,-and-volume-data-for-individual-stocks.)
37. [Get quick snapshots of real-time stock quotes with the FMP Stock Quote Short API. Access key stock data like current price, volume, and price changes for instant market insights.](#37-get-quick-snapshots-of-real-time-stock-quotes-with-the-fmp-stock-quote-short-api.-access-key-stock-data-like-current-price,-volume,-and-price-changes-for-instant-market-insights.)
38. [Track real-time trading activity occurring after regular market hours with the FMP Aftermarket Trade API. Access key details such as trade prices, sizes, and timestamps for trades executed during the post-market session.](#38-track-real-time-trading-activity-occurring-after-regular-market-hours-with-the-fmp-aftermarket-trade-api.-access-key-details-such-as-trade-prices,-sizes,-and-timestamps-for-trades-executed-during-the-post-market-session.)
39. [Access real-time aftermarket quotes for stocks with the FMP Aftermarket Quote API. Track bid and ask prices, volume, and other relevant data outside of regular trading hours.](#39-access-real-time-aftermarket-quotes-for-stocks-with-the-fmp-aftermarket-quote-api.-track-bid-and-ask-prices,-volume,-and-other-relevant-data-outside-of-regular-trading-hours.)
40. [Track stock price fluctuations in real-time with the FMP Stock Price Change API. Monitor percentage and value changes over various time periods, including daily, weekly, monthly, and long-term.](#40-track-stock-price-fluctuations-in-real-time-with-the-fmp-stock-price-change-api.-monitor-percentage-and-value-changes-over-various-time-periods,-including-daily,-weekly,-monthly,-and-long-term.)
41. [Retrieve multiple real-time stock quotes in a single request with the FMP Stock Batch Quote API. Access current prices, volume, and detailed data for multiple companies at once, making it easier to track large portfolios or monitor multiple stocks simultaneously.](#41-retrieve-multiple-real-time-stock-quotes-in-a-single-request-with-the-fmp-stock-batch-quote-api.-access-current-prices,-volume,-and-detailed-data-for-multiple-companies-at-once,-making-it-easier-to-track-large-portfolios-or-monitor-multiple-stocks-simultaneously.)
42. [Access real-time, short-form quotes for multiple stocks with the FMP Stock Batch Quote Short API. Get a quick snapshot of key stock data such as current price, change, and volume for several companies in one streamlined request.](#42-access-real-time,-short-form-quotes-for-multiple-stocks-with-the-fmp-stock-batch-quote-short-api.-get-a-quick-snapshot-of-key-stock-data-such-as-current-price,-change,-and-volume-for-several-companies-in-one-streamlined-request.)
43. [Retrieve real-time aftermarket trading data for multiple stocks with the FMP Batch Aftermarket Trade API. Track post-market trade prices, volumes, and timestamps across several companies simultaneously.](#43-retrieve-real-time-aftermarket-trading-data-for-multiple-stocks-with-the-fmp-batch-aftermarket-trade-api.-track-post-market-trade-prices,-volumes,-and-timestamps-across-several-companies-simultaneously.)
44. [Retrieve real-time aftermarket quotes for multiple stocks with the FMP Batch Aftermarket Quote API. Access bid and ask prices, volume, and other relevant data for several companies during post-market trading.](#44-retrieve-real-time-aftermarket-quotes-for-multiple-stocks-with-the-fmp-batch-aftermarket-quote-api.-access-bid-and-ask-prices,-volume,-and-other-relevant-data-for-several-companies-during-post-market-trading.)
45. [Retrieve real-time stock quotes for all listed stocks on a specific exchange with the FMP Exchange Stock Quotes API. Track price changes and trading activity across the entire exchange.](#45-retrieve-real-time-stock-quotes-for-all-listed-stocks-on-a-specific-exchange-with-the-fmp-exchange-stock-quotes-api.-track-price-changes-and-trading-activity-across-the-entire-exchange.)
46. [Access real-time quotes for mutual funds with the FMP Mutual Fund Price Quotes API. Track current prices, performance changes, and key data for various mutual funds.](#46-access-real-time-quotes-for-mutual-funds-with-the-fmp-mutual-fund-price-quotes-api.-track-current-prices,-performance-changes,-and-key-data-for-various-mutual-funds.)
47. [Get real-time price quotes for exchange-traded funds (ETFs) with the FMP ETF Price Quotes API. Track current prices, performance changes, and key data for a wide variety of ETFs.](#47-get-real-time-price-quotes-for-exchange-traded-funds-(etfs)-with-the-fmp-etf-price-quotes-api.-track-current-prices,-performance-changes,-and-key-data-for-a-wide-variety-of-etfs.)
48. [Get up-to-the-minute quotes for commodities with the FMP Real-Time Commodities Quotes API. Track the latest prices, changes, and volumes for a wide range of commodities, including oil, gold, and agricultural products.](#48-get-up-to-the-minute-quotes-for-commodities-with-the-fmp-real-time-commodities-quotes-api.-track-the-latest-prices,-changes,-and-volumes-for-a-wide-range-of-commodities,-including-oil,-gold,-and-agricultural-products.)
49. [Access real-time cryptocurrency quotes with the FMP Full Cryptocurrency Quotes API. Track live prices, trading volumes, and price changes for a wide range of digital assets.](#49-access-real-time-cryptocurrency-quotes-with-the-fmp-full-cryptocurrency-quotes-api.-track-live-prices,-trading-volumes,-and-price-changes-for-a-wide-range-of-digital-assets.)
50. [Retrieve real-time quotes for multiple forex currency pairs with the FMP Batch Forex Quote API. Get real-time price changes and updates for a variety of forex pairs in a single request.](#50-retrieve-real-time-quotes-for-multiple-forex-currency-pairs-with-the-fmp-batch-forex-quote-api.-get-real-time-price-changes-and-updates-for-a-variety-of-forex-pairs-in-a-single-request.)
51. [Track real-time movements of major stock market indexes with the FMP Stock Market Index Quotes API. Access live quotes for global indexes and monitor changes in their performance.](#51-track-real-time-movements-of-major-stock-market-indexes-with-the-fmp-stock-market-index-quotes-api.-access-live-quotes-for-global-indexes-and-monitor-changes-in-their-performance.)
52. [Access detailed income statement data for publicly traded companies with the Income Statements API. Track profitability, compare competitors, and identify business trends with up-to-date financial data.](#52-access-detailed-income-statement-data-for-publicly-traded-companies-with-the-income-statements-api.-track-profitability,-compare-competitors,-and-identify-business-trends-with-up-to-date-financial-data.)
53. [Access detailed balance sheet statements for publicly traded companies with the Balance Sheet Data API. Analyze assets, liabilities, and shareholder equity to gain insights into a company's financial health.](#53-access-detailed-balance-sheet-statements-for-publicly-traded-companies-with-the-balance-sheet-data-api.-analyze-assets,-liabilities,-and-shareholder-equity-to-gain-insights-into-a-company's-financial-health.)
54. [Gain insights into a company's cash flow activities with the Cash Flow Statements API. Analyze cash generated and used from operations, investments, and financing activities to evaluate the financial health and sustainability of a business.](#54-gain-insights-into-a-company's-cash-flow-activities-with-the-cash-flow-statements-api.-analyze-cash-generated-and-used-from-operations,-investments,-and-financing-activities-to-evaluate-the-financial-health-and-sustainability-of-a-business.)
55. [Latest Financial Statements API](#55-latest-financial-statements-api)
56. [Income Statements TTM API](#56-income-statements-ttm-api)
57. [Balance Sheet Statements TTM API](#57-balance-sheet-statements-ttm-api)
58. [Cashflow Statements TTM API](#58-cashflow-statements-ttm-api)
59. [Access essential financial metrics for a company with the FMP Financial Key Metrics API. Evaluate revenue, net income, P/E ratio, and more to assess performance and compare it to competitors.](#59-access-essential-financial-metrics-for-a-company-with-the-fmp-financial-key-metrics-api.-evaluate-revenue,-net-income,-p/e-ratio,-and-more-to-assess-performance-and-compare-it-to-competitors.)
60. [Analyze a company's financial performance using the Financial Ratios API. This API provides detailed profitability, liquidity, and efficiency ratios, enabling users to assess a company's operational and financial health across various metrics.](#60-analyze-a-company's-financial-performance-using-the-financial-ratios-api.-this-api-provides-detailed-profitability,-liquidity,-and-efficiency-ratios,-enabling-users-to-assess-a-company's-operational-and-financial-health-across-various-metrics.)
61. [Retrieve a comprehensive set of trailing twelve-month (TTM) key performance metrics with the TTM Key Metrics API. Access data related to a company's profitability, capital efficiency, and liquidity, allowing for detailed analysis of its financial health over the past year.](#61-retrieve-a-comprehensive-set-of-trailing-twelve-month-(ttm)-key-performance-metrics-with-the-ttm-key-metrics-api.-access-data-related-to-a-company's-profitability,-capital-efficiency,-and-liquidity,-allowing-for-detailed-analysis-of-its-financial-health-over-the-past-year.)
62. [Gain access to trailing twelve-month (TTM) financial ratios with the TTM Ratios API. This API provides key performance metrics over the past year, including profitability, liquidity, and efficiency ratios.](#62-gain-access-to-trailing-twelve-month-(ttm)-financial-ratios-with-the-ttm-ratios-api.-this-api-provides-key-performance-metrics-over-the-past-year,-including-profitability,-liquidity,-and-efficiency-ratios.)
63. [Assess a company's financial strength using the Financial Health Scores API. This API provides key metrics such as the Altman Z-Score and Piotroski Score, giving users insights into a company’s overall financial health and stability.](#63-assess-a-company's-financial-strength-using-the-financial-health-scores-api.-this-api-provides-key-metrics-such-as-the-altman-z-score-and-piotroski-score,-giving-users-insights-into-a-company’s-overall-financial-health-and-stability.)
64. [Retrieve a company's owner earnings with the Owner Earnings API, which provides a more accurate representation of cash available to shareholders by adjusting net income. This metric is crucial for evaluating a company’s profitability from the perspective of investors.](#64-retrieve-a-company's-owner-earnings-with-the-owner-earnings-api,-which-provides-a-more-accurate-representation-of-cash-available-to-shareholders-by-adjusting-net-income.-this-metric-is-crucial-for-evaluating-a-company’s-profitability-from-the-perspective-of-investors.)
65. [Access a company's enterprise value using the Enterprise Values API. This metric offers a comprehensive view of a company's total market value by combining both its equity (market capitalization) and debt, providing a better understanding of its worth.](#65-access-a-company's-enterprise-value-using-the-enterprise-values-api.-this-metric-offers-a-comprehensive-view-of-a-company's-total-market-value-by-combining-both-its-equity-(market-capitalization)-and-debt,-providing-a-better-understanding-of-its-worth.)
66. [Track key financial growth metrics with the Income Statement Growth API. Analyze how revenue, profits, and expenses have evolved over time, offering insights into a company’s financial health and operational efficiency.](#66-track-key-financial-growth-metrics-with-the-income-statement-growth-api.-analyze-how-revenue,-profits,-and-expenses-have-evolved-over-time,-offering-insights-into-a-company’s-financial-health-and-operational-efficiency.)
67. [Analyze the growth of key balance sheet items over time with the Balance Sheet Statement Growth API. Track changes in assets, liabilities, and equity to understand the financial evolution of a company.](#67-analyze-the-growth-of-key-balance-sheet-items-over-time-with-the-balance-sheet-statement-growth-api.-track-changes-in-assets,-liabilities,-and-equity-to-understand-the-financial-evolution-of-a-company.)
68. [Measure the growth rate of a company’s cash flow with the FMP Cashflow Statement Growth API. Determine how quickly a company’s cash flow is increasing or decreasing over time.](#68-measure-the-growth-rate-of-a-company’s-cash-flow-with-the-fmp-cashflow-statement-growth-api.-determine-how-quickly-a-company’s-cash-flow-is-increasing-or-decreasing-over-time.)
69. [Analyze the growth of key financial statement items across income, balance sheet, and cash flow statements with the Financial Statement Growth API. Track changes over time to understand trends in financial performance.](#69-analyze-the-growth-of-key-financial-statement-items-across-income,-balance-sheet,-and-cash-flow-statements-with-the-financial-statement-growth-api.-track-changes-over-time-to-understand-trends-in-financial-performance.)
70. [Financial Reports Dates API](#70-financial-reports-dates-api)
71. [Access comprehensive annual reports with the FMP Annual Reports on Form 10-K API. Obtain detailed information about a company’s financial performance, business operations, and risk factors as reported to the SEC.](#71-access-comprehensive-annual-reports-with-the-fmp-annual-reports-on-form-10-k-api.-obtain-detailed-information-about-a-company’s-financial-performance,-business-operations,-and-risk-factors-as-reported-to-the-sec.)
72. [Download detailed 10-K reports in XLSX format with the Financial Reports Form 10-K XLSX API. Effortlessly access and analyze annual financial data for companies in a spreadsheet-friendly format.](#72-download-detailed-10-k-reports-in-xlsx-format-with-the-financial-reports-form-10-k-xlsx-api.-effortlessly-access-and-analyze-annual-financial-data-for-companies-in-a-spreadsheet-friendly-format.)
73. [Access detailed revenue breakdowns by product line with the Revenue Product Segmentation API. Understand which products drive a company's earnings and get insights into the performance of individual product segments.](#73-access-detailed-revenue-breakdowns-by-product-line-with-the-revenue-product-segmentation-api.-understand-which-products-drive-a-company's-earnings-and-get-insights-into-the-performance-of-individual-product-segments.)
74. [Access detailed revenue breakdowns by geographic region with the Revenue Geographic Segments API. Analyze how different regions contribute to a company’s total revenue and identify key markets for growth.](#74-access-detailed-revenue-breakdowns-by-geographic-region-with-the-revenue-geographic-segments-api.-analyze-how-different-regions-contribute-to-a-company’s-total-revenue-and-identify-key-markets-for-growth.)
75. [Retrieve income statements as they were reported by the company with the As Reported Income Statements API. Access raw financial data directly from official company filings, including revenue, expenses, and net income.](#75-retrieve-income-statements-as-they-were-reported-by-the-company-with-the-as-reported-income-statements-api.-access-raw-financial-data-directly-from-official-company-filings,-including-revenue,-expenses,-and-net-income.)
76. [Access balance sheets as reported by the company with the As Reported Balance Statements API. View detailed financial data on assets, liabilities, and equity directly from official filings.](#76-access-balance-sheets-as-reported-by-the-company-with-the-as-reported-balance-statements-api.-view-detailed-financial-data-on-assets,-liabilities,-and-equity-directly-from-official-filings.)
77. [View cash flow statements as reported by the company with the As Reported Cash Flow Statements API. Analyze a company's cash flows related to operations, investments, and financing directly from official reports.](#77-view-cash-flow-statements-as-reported-by-the-company-with-the-as-reported-cash-flow-statements-api.-analyze-a-company's-cash-flows-related-to-operations,-investments,-and-financing-directly-from-official-reports.)
78. [Retrieve comprehensive financial statements as reported by companies with FMP As Reported Financial Statements API. Access complete data across income, balance sheet, and cash flow statements in their original form for detailed analysis.](#78-retrieve-comprehensive-financial-statements-as-reported-by-companies-with-fmp-as-reported-financial-statements-api.-access-complete-data-across-income,-balance-sheet,-and-cash-flow-statements-in-their-original-form-for-detailed-analysis.)
79. [Access simplified stock chart data using the FMP Basic Stock Chart API. This API provides essential charting information, including date, price, and trading volume, making it ideal for tracking stock performance with minimal data and creating basic price and volume charts.](#79-access-simplified-stock-chart-data-using-the-fmp-basic-stock-chart-api.-this-api-provides-essential-charting-information,-including-date,-price,-and-trading-volume,-making-it-ideal-for-tracking-stock-performance-with-minimal-data-and-creating-basic-price-and-volume-charts.)
80. [Access full price and volume data for any stock symbol using the FMP Comprehensive Stock Price and Volume Data API. Get detailed insights, including open, high, low, close prices, trading volume, price changes, percentage changes, and volume-weighted average price (VWAP).](#80-access-full-price-and-volume-data-for-any-stock-symbol-using-the-fmp-comprehensive-stock-price-and-volume-data-api.-get-detailed-insights,-including-open,-high,-low,-close-prices,-trading-volume,-price-changes,-percentage-changes,-and-volume-weighted-average-price-(vwap).)
81. [Access stock price and volume data without adjustments for stock splits with the FMP Unadjusted Stock Price Chart API. Get accurate insights into stock performance, including open, high, low, and close prices, along with trading volume, without split-related changes.](#81-access-stock-price-and-volume-data-without-adjustments-for-stock-splits-with-the-fmp-unadjusted-stock-price-chart-api.-get-accurate-insights-into-stock-performance,-including-open,-high,-low,-and-close-prices,-along-with-trading-volume,-without-split-related-changes.)
82. [Analyze stock performance with dividend adjustments using the FMP Dividend-Adjusted Price Chart API. Access end-of-day price and volume data that accounts for dividend payouts, offering a more comprehensive view of stock trends over time.](#82-analyze-stock-performance-with-dividend-adjustments-using-the-fmp-dividend-adjusted-price-chart-api.-access-end-of-day-price-and-volume-data-that-accounts-for-dividend-payouts,-offering-a-more-comprehensive-view-of-stock-trends-over-time.)
83. [Access precise intraday stock price and volume data with the FMP 1-Minute Interval Stock Chart API. Retrieve real-time or historical stock data in 1-minute intervals, including key information such as open, high, low, and close prices, and trading volume for each minute.](#83-access-precise-intraday-stock-price-and-volume-data-with-the-fmp-1-minute-interval-stock-chart-api.-retrieve-real-time-or-historical-stock-data-in-1-minute-intervals,-including-key-information-such-as-open,-high,-low,-and-close-prices,-and-trading-volume-for-each-minute.)
84. [Access stock price and volume data with the FMP 5-Minute Interval Stock Chart API. Retrieve detailed stock data in 5-minute intervals, including open, high, low, and close prices, along with trading volume for each 5-minute period. This API is perfect for short-term trading analysis and building intraday charts.](#84-access-stock-price-and-volume-data-with-the-fmp-5-minute-interval-stock-chart-api.-retrieve-detailed-stock-data-in-5-minute-intervals,-including-open,-high,-low,-and-close-prices,-along-with-trading-volume-for-each-5-minute-period.-this-api-is-perfect-for-short-term-trading-analysis-and-building-intraday-charts.)
85. [Access stock price and volume data with the FMP 15-Minute Interval Stock Chart API. Retrieve detailed stock data in 15-minute intervals, including open, high, low, close prices, and trading volume. This API is ideal for creating intraday charts and analyzing medium-term price trends during the trading day.](#85-access-stock-price-and-volume-data-with-the-fmp-15-minute-interval-stock-chart-api.-retrieve-detailed-stock-data-in-15-minute-intervals,-including-open,-high,-low,-close-prices,-and-trading-volume.-this-api-is-ideal-for-creating-intraday-charts-and-analyzing-medium-term-price-trends-during-the-trading-day.)
86. [Access stock price and volume data with the FMP 30-Minute Interval Stock Chart API. Retrieve essential stock data in 30-minute intervals, including open, high, low, close prices, and trading volume. This API is perfect for creating intraday charts and tracking medium-term price movements for more strategic trading decisions.](#86-access-stock-price-and-volume-data-with-the-fmp-30-minute-interval-stock-chart-api.-retrieve-essential-stock-data-in-30-minute-intervals,-including-open,-high,-low,-close-prices,-and-trading-volume.-this-api-is-perfect-for-creating-intraday-charts-and-tracking-medium-term-price-movements-for-more-strategic-trading-decisions.)
87. [Track stock price movements over hourly intervals with the FMP 1-Hour Interval Stock Chart API. Access essential stock price and volume data, including open, high, low, and close prices for each hour, to analyze broader intraday trends with precision.](#87-track-stock-price-movements-over-hourly-intervals-with-the-fmp-1-hour-interval-stock-chart-api.-access-essential-stock-price-and-volume-data,-including-open,-high,-low,-and-close-prices-for-each-hour,-to-analyze-broader-intraday-trends-with-precision.)
88. [Analyze stock price movements over extended intraday periods with the FMP 4-Hour Interval Stock Chart API. Access key stock price and volume data in 4-hour intervals, perfect for tracking longer intraday trends and understanding broader market movements.](#88-analyze-stock-price-movements-over-extended-intraday-periods-with-the-fmp-4-hour-interval-stock-chart-api.-access-key-stock-price-and-volume-data-in-4-hour-intervals,-perfect-for-tracking-longer-intraday-trends-and-understanding-broader-market-movements.)
89. [Access real-time and historical Treasury rates for all maturities with the FMP Treasury Rates API. Track key benchmarks for interest rates across the economy.](#89-access-real-time-and-historical-treasury-rates-for-all-maturities-with-the-fmp-treasury-rates-api.-track-key-benchmarks-for-interest-rates-across-the-economy.)
90. [Access real-time and historical economic data for key indicators like GDP, unemployment, and inflation with the FMP Economic Indicators API. Use this data to measure economic performance and identify growth trends.](#90-access-real-time-and-historical-economic-data-for-key-indicators-like-gdp,-unemployment,-and-inflation-with-the-fmp-economic-indicators-api.-use-this-data-to-measure-economic-performance-and-identify-growth-trends.)
91. [Stay informed with the FMP Economic Data Releases Calendar API. Access a comprehensive calendar of upcoming economic data releases to prepare for market impacts and make informed investment decisions.](#91-stay-informed-with-the-fmp-economic-data-releases-calendar-api.-access-a-comprehensive-calendar-of-upcoming-economic-data-releases-to-prepare-for-market-impacts-and-make-informed-investment-decisions.)
92. [Access the market risk premium for specific dates with the FMP Market Risk Premium API. Use this key financial metric to assess the additional return expected from investing in the stock market over a risk-free investment.](#92-access-the-market-risk-premium-for-specific-dates-with-the-fmp-market-risk-premium-api.-use-this-key-financial-metric-to-assess-the-additional-return-expected-from-investing-in-the-stock-market-over-a-risk-free-investment.)
93. [Stay informed about upcoming dividend payments with the FMP Dividends Company API. This API provides essential dividend data for individual stock symbols, including record dates, payment dates, declaration dates, and more.](#93-stay-informed-about-upcoming-dividend-payments-with-the-fmp-dividends-company-api.-this-api-provides-essential-dividend-data-for-individual-stock-symbols,-including-record-dates,-payment-dates,-declaration-dates,-and-more.)
94. [Stay informed on upcoming dividend events with the Dividend Events Calendar API. Access a comprehensive schedule of dividend-related dates for all stocks, including record dates, payment dates, declaration dates, and dividend yields.](#94-stay-informed-on-upcoming-dividend-events-with-the-dividend-events-calendar-api.-access-a-comprehensive-schedule-of-dividend-related-dates-for-all-stocks,-including-record-dates,-payment-dates,-declaration-dates,-and-dividend-yields.)
95. [Retrieve in-depth earnings information with the FMP Earnings Report API. Gain access to key financial data for a specific stock symbol, including earnings report dates, EPS estimates, and revenue projections to help you stay on top of company performance.](#95-retrieve-in-depth-earnings-information-with-the-fmp-earnings-report-api.-gain-access-to-key-financial-data-for-a-specific-stock-symbol,-including-earnings-report-dates,-eps-estimates,-and-revenue-projections-to-help-you-stay-on-top-of-company-performance.)
96. [Stay informed on upcoming and past earnings announcements with the FMP Earnings Calendar API. Access key data, including announcement dates, estimated earnings per share (EPS), and actual EPS for publicly traded companies.](#96-stay-informed-on-upcoming-and-past-earnings-announcements-with-the-fmp-earnings-calendar-api.-access-key-data,-including-announcement-dates,-estimated-earnings-per-share-(eps),-and-actual-eps-for-publicly-traded-companies.)
97. [Access a comprehensive list of all upcoming initial public offerings (IPOs) with the FMP IPO Calendar API. Stay up to date on the latest companies entering the public market, with essential details on IPO dates, company names, expected pricing, and exchange listings.](#97-access-a-comprehensive-list-of-all-upcoming-initial-public-offerings-(ipos)-with-the-fmp-ipo-calendar-api.-stay-up-to-date-on-the-latest-companies-entering-the-public-market,-with-essential-details-on-ipo-dates,-company-names,-expected-pricing,-and-exchange-listings.)
98. [Access a comprehensive list of disclosure filings for upcoming initial public offerings (IPOs) with the FMP IPO Disclosures API. Stay updated on regulatory filings, including filing dates, effectiveness dates, CIK numbers, and form types, with direct links to official SEC documents.](#98-access-a-comprehensive-list-of-disclosure-filings-for-upcoming-initial-public-offerings-(ipos)-with-the-fmp-ipo-disclosures-api.-stay-updated-on-regulatory-filings,-including-filing-dates,-effectiveness-dates,-cik-numbers,-and-form-types,-with-direct-links-to-official-sec-documents.)
99. [Access comprehensive information on IPO prospectuses with the FMP IPO Prospectus API. Get key financial details, such as public offering prices, discounts, commissions, proceeds before expenses, and more. This API also provides links to official SEC prospectuses, helping investors stay informed on companies entering the public market.](#99-access-comprehensive-information-on-ipo-prospectuses-with-the-fmp-ipo-prospectus-api.-get-key-financial-details,-such-as-public-offering-prices,-discounts,-commissions,-proceeds-before-expenses,-and-more.-this-api-also-provides-links-to-official-sec-prospectuses,-helping-investors-stay-informed-on-companies-entering-the-public-market.)
100. [Access detailed information on stock splits for a specific company using the FMP Stock Split Details API. This API provides essential data, including the split date and the split ratio, helping users understand changes in a company's share structure after a stock split.](#100-access-detailed-information-on-stock-splits-for-a-specific-company-using-the-fmp-stock-split-details-api.-this-api-provides-essential-data,-including-the-split-date-and-the-split-ratio,-helping-users-understand-changes-in-a-company's-share-structure-after-a-stock-split.)
101. [Stay informed about upcoming stock splits with the FMP Stock Splits Calendar API. This API provides essential data on upcoming stock splits across multiple companies, including the split date and ratio, helping you track changes in share structures before they occur.](#101-stay-informed-about-upcoming-stock-splits-with-the-fmp-stock-splits-calendar-api.-this-api-provides-essential-data-on-upcoming-stock-splits-across-multiple-companies,-including-the-split-date-and-ratio,-helping-you-track-changes-in-share-structures-before-they-occur.)
102. [Access available earnings transcripts for companies with the FMP Latest Earning Transcripts API. Retrieve a list of companies with earnings transcripts, along with the total number of transcripts available for each company.](#102-access-available-earnings-transcripts-for-companies-with-the-fmp-latest-earning-transcripts-api.-retrieve-a-list-of-companies-with-earnings-transcripts,-along-with-the-total-number-of-transcripts-available-for-each-company.)
103. [Access the full transcript of a company’s earnings call with the FMP Earnings Transcript API. Stay informed about a company’s financial performance, future plans, and overall strategy by analyzing management's communication.](#103-access-the-full-transcript-of-a-company’s-earnings-call-with-the-fmp-earnings-transcript-api.-stay-informed-about-a-company’s-financial-performance,-future-plans,-and-overall-strategy-by-analyzing-management's-communication.)
104. [Access earnings call transcript dates for specific companies with the FMP Transcripts Dates By Symbol API. Get a comprehensive overview of earnings call schedules based on fiscal year and quarter.](#104-access-earnings-call-transcript-dates-for-specific-companies-with-the-fmp-transcripts-dates-by-symbol-api.-get-a-comprehensive-overview-of-earnings-call-schedules-based-on-fiscal-year-and-quarter.)
105. [Access the latest articles from Financial Modeling Prep with the FMP Articles API. Get comprehensive updates including headlines, snippets, and publication URLs.](#105-access-the-latest-articles-from-financial-modeling-prep-with-the-fmp-articles-api.-get-comprehensive-updates-including-headlines,-snippets,-and-publication-urls.)
106. [Access the latest general news articles from a variety of sources with the FMP General News API. Obtain headlines, snippets, and publication URLs for comprehensive news coverage.](#106-access-the-latest-general-news-articles-from-a-variety-of-sources-with-the-fmp-general-news-api.-obtain-headlines,-snippets,-and-publication-urls-for-comprehensive-news-coverage.)
107. [Access official company press releases with the FMP Press Releases API. Get real-time updates on corporate announcements, earnings reports, mergers, and more.](#107-access-official-company-press-releases-with-the-fmp-press-releases-api.-get-real-time-updates-on-corporate-announcements,-earnings-reports,-mergers,-and-more.)
108. [Stay informed with the latest stock market news using the FMP Stock News Feed API. Access headlines, snippets, publication URLs, and ticker symbols for the most recent articles from a variety of sources.](#108-stay-informed-with-the-latest-stock-market-news-using-the-fmp-stock-news-feed-api.-access-headlines,-snippets,-publication-urls,-and-ticker-symbols-for-the-most-recent-articles-from-a-variety-of-sources.)
109. [Stay informed with the latest cryptocurrency news using the FMP Crypto News API. Access a curated list of articles from various sources, including headlines, snippets, and publication URLs.](#109-stay-informed-with-the-latest-cryptocurrency-news-using-the-fmp-crypto-news-api.-access-a-curated-list-of-articles-from-various-sources,-including-headlines,-snippets,-and-publication-urls.)
110. [Stay updated with the latest forex news articles from various sources using the FMP Forex News API. Access headlines, snippets, and publication URLs for comprehensive market insights.](#110-stay-updated-with-the-latest-forex-news-articles-from-various-sources-using-the-fmp-forex-news-api.-access-headlines,-snippets,-and-publication-urls-for-comprehensive-market-insights.)
111. [Search for company press releases with the FMP Search Press Releases API. Find specific corporate announcements and updates by entering a stock symbol or company name.](#111-search-for-company-press-releases-with-the-fmp-search-press-releases-api.-find-specific-corporate-announcements-and-updates-by-entering-a-stock-symbol-or-company-name.)
112. [Search for stock-related news using the FMP Search Stock News API. Find specific stock news by entering a ticker symbol or company name to track the latest developments.](#112-search-for-stock-related-news-using-the-fmp-search-stock-news-api.-find-specific-stock-news-by-entering-a-ticker-symbol-or-company-name-to-track-the-latest-developments.)
113. [Search for cryptocurrency news using the FMP Search Crypto News API. Retrieve news related to specific coins or tokens by entering their name or symbol.](#113-search-for-cryptocurrency-news-using-the-fmp-search-crypto-news-api.-retrieve-news-related-to-specific-coins-or-tokens-by-entering-their-name-or-symbol.)
114. [Search for foreign exchange news using the FMP Search Forex News API. Find targeted news on specific currency pairs by entering their symbols for focused updates.](#114-search-for-foreign-exchange-news-using-the-fmp-search-forex-news-api.-find-targeted-news-on-specific-currency-pairs-by-entering-their-symbols-for-focused-updates.)
115. [Stay up to date with the most recent SEC filings related to institutional ownership using the Institutional Ownership Filings API. This tool allows you to track the latest reports and disclosures from institutional investors, giving you a real-time view of major holdings and regulatory submissions.](#115-stay-up-to-date-with-the-most-recent-sec-filings-related-to-institutional-ownership-using-the-institutional-ownership-filings-api.-this-tool-allows-you-to-track-the-latest-reports-and-disclosures-from-institutional-investors,-giving-you-a-real-time-view-of-major-holdings-and-regulatory-submissions.)
116. [The SEC Filings Extract API allows users to extract detailed data directly from official SEC filings. This API provides access to key information such as company shares, security details, and filing links, making it easier to analyze corporate disclosures.](#116-the-sec-filings-extract-api-allows-users-to-extract-detailed-data-directly-from-official-sec-filings.-this-api-provides-access-to-key-information-such-as-company-shares,-security-details,-and-filing-links,-making-it-easier-to-analyze-corporate-disclosures.)
117. [The Form 13F Filings Dates API allows you to retrieve dates associated with Form 13F filings by institutional investors. This is crucial for tracking stock holdings of institutional investors at specific points in time, providing valuable insights into their investment strategies.](#117-the-form-13f-filings-dates-api-allows-you-to-retrieve-dates-associated-with-form-13f-filings-by-institutional-investors.-this-is-crucial-for-tracking-stock-holdings-of-institutional-investors-at-specific-points-in-time,-providing-valuable-insights-into-their-investment-strategies.)
118. [The Filings Extract With Analytics By Holder API provides an analytical breakdown of institutional filings. This API offers insight into stock movements, strategies, and portfolio changes by major institutional holders, helping you understand their investment behavior and track significant changes in stock ownership.](#118-the-filings-extract-with-analytics-by-holder-api-provides-an-analytical-breakdown-of-institutional-filings.-this-api-offers-insight-into-stock-movements,-strategies,-and-portfolio-changes-by-major-institutional-holders,-helping-you-understand-their-investment-behavior-and-track-significant-changes-in-stock-ownership.)
119. [The Holder Performance Summary API provides insights into the performance of institutional investors based on their stock holdings. This data helps track how well institutional holders are performing, their portfolio changes, and how their performance compares to benchmarks like the S&P 500.](#119-the-holder-performance-summary-api-provides-insights-into-the-performance-of-institutional-investors-based-on-their-stock-holdings.-this-data-helps-track-how-well-institutional-holders-are-performing,-their-portfolio-changes,-and-how-their-performance-compares-to-benchmarks-like-the-sandp-500.)
120. [The Holders Industry Breakdown API provides an overview of the sectors and industries that institutional holders are investing in. This API helps analyze how institutional investors distribute their holdings across different industries and track changes in their investment strategies over time.](#120-the-holders-industry-breakdown-api-provides-an-overview-of-the-sectors-and-industries-that-institutional-holders-are-investing-in.-this-api-helps-analyze-how-institutional-investors-distribute-their-holdings-across-different-industries-and-track-changes-in-their-investment-strategies-over-time.)
121. [The Positions Summary API provides a comprehensive snapshot of institutional holdings for a specific stock symbol. It tracks key metrics like the number of investors holding the stock, changes in the number of shares, total investment value, and ownership percentages over time.](#121-the-positions-summary-api-provides-a-comprehensive-snapshot-of-institutional-holdings-for-a-specific-stock-symbol.-it-tracks-key-metrics-like-the-number-of-investors-holding-the-stock,-changes-in-the-number-of-shares,-total-investment-value,-and-ownership-percentages-over-time.)
122. [The Industry Performance Summary API provides an overview of how various industries are performing financially. By analyzing the value of industries over a specific period, this API helps investors and analysts understand the health of entire sectors and make informed decisions about sector-based investments.](#122-the-industry-performance-summary-api-provides-an-overview-of-how-various-industries-are-performing-financially.-by-analyzing-the-value-of-industries-over-a-specific-period,-this-api-helps-investors-and-analysts-understand-the-health-of-entire-sectors-and-make-informed-decisions-about-sector-based-investments.)
123. [Retrieve analyst financial estimates for stock symbols with the FMP Financial Estimates API. Access projected figures like revenue, earnings per share (EPS), and other key financial metrics as forecasted by industry analysts to inform your investment decisions.](#123-retrieve-analyst-financial-estimates-for-stock-symbols-with-the-fmp-financial-estimates-api.-access-projected-figures-like-revenue,-earnings-per-share-(eps),-and-other-key-financial-metrics-as-forecasted-by-industry-analysts-to-inform-your-investment-decisions.)
124. [Quickly assess the financial health and performance of companies with the FMP Ratings Snapshot API. This API provides a comprehensive snapshot of financial ratings for stock symbols in our database, based on various key financial ratios.](#124-quickly-assess-the-financial-health-and-performance-of-companies-with-the-fmp-ratings-snapshot-api.-this-api-provides-a-comprehensive-snapshot-of-financial-ratings-for-stock-symbols-in-our-database,-based-on-various-key-financial-ratios.)
125. [Track changes in financial performance over time with the FMP Historical Ratings API. This API provides access to historical financial ratings for stock symbols in our database, allowing users to view ratings and key financial metric scores for specific dates.](#125-track-changes-in-financial-performance-over-time-with-the-fmp-historical-ratings-api.-this-api-provides-access-to-historical-financial-ratings-for-stock-symbols-in-our-database,-allowing-users-to-view-ratings-and-key-financial-metric-scores-for-specific-dates.)
126. [Gain insights into analysts' expectations for stock prices with the FMP Price Target Summary API. This API provides access to average price targets from analysts across various timeframes, helping investors assess future stock performance based on expert opinions.](#126-gain-insights-into-analysts'-expectations-for-stock-prices-with-the-fmp-price-target-summary-api.-this-api-provides-access-to-average-price-targets-from-analysts-across-various-timeframes,-helping-investors-assess-future-stock-performance-based-on-expert-opinions.)
127. [Access analysts' consensus price targets with the FMP Price Target Consensus API. This API provides high, low, median, and consensus price targets for stocks, offering investors a comprehensive view of market expectations for future stock prices.](#127-access-analysts'-consensus-price-targets-with-the-fmp-price-target-consensus-api.-this-api-provides-high,-low,-median,-and-consensus-price-targets-for-stocks,-offering-investors-a-comprehensive-view-of-market-expectations-for-future-stock-prices.)
128. [Access the latest stock grades from top analysts and financial institutions with the FMP Grades API. Track grading actions, such as upgrades, downgrades, or maintained ratings, for specific stock symbols, providing valuable insight into how experts evaluate companies over time.](#128-access-the-latest-stock-grades-from-top-analysts-and-financial-institutions-with-the-fmp-grades-api.-track-grading-actions,-such-as-upgrades,-downgrades,-or-maintained-ratings,-for-specific-stock-symbols,-providing-valuable-insight-into-how-experts-evaluate-companies-over-time.)
129. [Access a comprehensive record of analyst grades with the FMP Historical Grades API. This tool allows you to track historical changes in analyst ratings for specific stock symbol](#129-access-a-comprehensive-record-of-analyst-grades-with-the-fmp-historical-grades-api.-this-tool-allows-you-to-track-historical-changes-in-analyst-ratings-for-specific-stock-symbol)
130. [Quickly access an overall view of analyst ratings with the FMP Grades Summary API. This API provides a consolidated summary of market sentiment for individual stock symbols, including the total number of strong buy, buy, hold, sell, and strong sell ratings. Understand the overall consensus on a stock’s outlook with just a few data points.](#130-quickly-access-an-overall-view-of-analyst-ratings-with-the-fmp-grades-summary-api.-this-api-provides-a-consolidated-summary-of-market-sentiment-for-individual-stock-symbols,-including-the-total-number-of-strong-buy,-buy,-hold,-sell,-and-strong-sell-ratings.-understand-the-overall-consensus-on-a-stock’s-outlook-with-just-a-few-data-points.)
131. [Get a snapshot of sector performance using the Market Sector Performance Snapshot API. Analyze how different industries are performing in the market based on average changes across sectors.](#131-get-a-snapshot-of-sector-performance-using-the-market-sector-performance-snapshot-api.-analyze-how-different-industries-are-performing-in-the-market-based-on-average-changes-across-sectors.)
132. [Access detailed performance data by industry using the Industry Performance Snapshot API. Analyze trends, movements, and daily performance metrics for specific industries across various stock exchanges.](#132-access-detailed-performance-data-by-industry-using-the-industry-performance-snapshot-api.-analyze-trends,-movements,-and-daily-performance-metrics-for-specific-industries-across-various-stock-exchanges.)
133. [Access historical sector performance data using the Historical Market Sector Performance API. Review how different sectors have performed over time across various stock exchanges.](#133-access-historical-sector-performance-data-using-the-historical-market-sector-performance-api.-review-how-different-sectors-have-performed-over-time-across-various-stock-exchanges.)
134. [Access historical performance data for industries using the Historical Industry Performance API. Track long-term trends and analyze how different industries have evolved over time across various stock exchanges.](#134-access-historical-performance-data-for-industries-using-the-historical-industry-performance-api.-track-long-term-trends-and-analyze-how-different-industries-have-evolved-over-time-across-various-stock-exchanges.)
135. [Retrieve the price-to-earnings (P/E) ratios for various sectors using the Sector P/E Snapshot API. Compare valuation levels across sectors to better understand market valuations.](#135-retrieve-the-price-to-earnings-(p/e)-ratios-for-various-sectors-using-the-sector-p/e-snapshot-api.-compare-valuation-levels-across-sectors-to-better-understand-market-valuations.)
136. [View price-to-earnings (P/E) ratios for different industries using the Industry P/E Snapshot API. Analyze valuation levels across various industries to understand how each is priced relative to its earnings.](#136-view-price-to-earnings-(p/e)-ratios-for-different-industries-using-the-industry-p/e-snapshot-api.-analyze-valuation-levels-across-various-industries-to-understand-how-each-is-priced-relative-to-its-earnings.)
137. [Access historical price-to-earnings (P/E) ratios for various sectors using the Historical Sector P/E API. Analyze how sector valuations have evolved over time to understand long-term trends and market shifts.](#137-access-historical-price-to-earnings-(p/e)-ratios-for-various-sectors-using-the-historical-sector-p/e-api.-analyze-how-sector-valuations-have-evolved-over-time-to-understand-long-term-trends-and-market-shifts.)
138. [Access historical price-to-earnings (P/E) ratios by industry using the Historical Industry P/E API. Track valuation trends across various industries to understand how market sentiment and valuations have evolved over time.](#138-access-historical-price-to-earnings-(p/e)-ratios-by-industry-using-the-historical-industry-p/e-api.-track-valuation-trends-across-various-industries-to-understand-how-market-sentiment-and-valuations-have-evolved-over-time.)
139. [Track the stocks with the largest price increases using the Top Stock Gainers API. Identify the companies that are leading the market with significant price surges, offering potential growth opportunities.](#139-track-the-stocks-with-the-largest-price-increases-using-the-top-stock-gainers-api.-identify-the-companies-that-are-leading-the-market-with-significant-price-surges,-offering-potential-growth-opportunities.)
140. [Access data on the stocks with the largest price drops using the Biggest Stock Losers API. Identify companies experiencing significant declines and track the stocks that are falling the fastest in the market.](#140-access-data-on-the-stocks-with-the-largest-price-drops-using-the-biggest-stock-losers-api.-identify-companies-experiencing-significant-declines-and-track-the-stocks-that-are-falling-the-fastest-in-the-market.)
141. [View the most actively traded stocks using the Top Traded Stocks API. Identify the companies experiencing the highest trading volumes in the market and track where the most trading activity is happening.](#141-view-the-most-actively-traded-stocks-using-the-top-traded-stocks-api.-identify-the-companies-experiencing-the-highest-trading-volumes-in-the-market-and-track-where-the-most-trading-activity-is-happening.)
142. [Simple Moving Average API](#142-simple-moving-average-api)
143. [Exponential Moving Average API](#143-exponential-moving-average-api)
144. [Weighted Moving Average API](#144-weighted-moving-average-api)
145. [Double Exponential Moving Average API](#145-double-exponential-moving-average-api)
146. [Triple Exponential Moving Average API](#146-triple-exponential-moving-average-api)
147. [Relative Strength Index API](#147-relative-strength-index-api)
148. [Standard Deviation API](#148-standard-deviation-api)
149. [Williams API](#149-williams-api)
150. [Average Directional Index API](#150-average-directional-index-api)
151. [Get a detailed breakdown of the assets held within ETFs and mutual funds using the FMP ETF & Fund Holdings API. Access real-time data on the specific securities and their weights in the portfolio, providing insights into asset composition and fund strategies.](#151-get-a-detailed-breakdown-of-the-assets-held-within-etfs-and-mutual-funds-using-the-fmp-etf-and-fund-holdings-api.-access-real-time-data-on-the-specific-securities-and-their-weights-in-the-portfolio,-providing-insights-into-asset-composition-and-fund-strategies.)
152. [Access comprehensive data on ETFs and mutual funds with the FMP ETF & Mutual Fund Information API. Retrieve essential details such as ticker symbol, fund name, expense ratio, assets under management, and more.](#152-access-comprehensive-data-on-etfs-and-mutual-funds-with-the-fmp-etf-and-mutual-fund-information-api.-retrieve-essential-details-such-as-ticker-symbol,-fund-name,-expense-ratio,-assets-under-management,-and-more.)
153. [Gain insight into how ETFs and mutual funds distribute assets across different countries with the FMP ETF & Fund Country Allocation API. This tool provides detailed information on the percentage of assets allocated to various regions, helping you make informed investment decisions.](#153-gain-insight-into-how-etfs-and-mutual-funds-distribute-assets-across-different-countries-with-the-fmp-etf-and-fund-country-allocation-api.-this-tool-provides-detailed-information-on-the-percentage-of-assets-allocated-to-various-regions,-helping-you-make-informed-investment-decisions.)
154. [Discover which ETFs hold specific stocks with the FMP ETF Asset Exposure API. Access detailed information on market value, share numbers, and weight percentages for assets within ETFs.](#154-discover-which-etfs-hold-specific-stocks-with-the-fmp-etf-asset-exposure-api.-access-detailed-information-on-market-value,-share-numbers,-and-weight-percentages-for-assets-within-etfs.)
155. [The FMP ETF Sector Weighting API provides a breakdown of the percentage of an ETF's assets that are invested in each sector. For example, an investor may want to invest in an ETF that has a high exposure to the technology sector if they believe that the technology sector is poised for growth.](#155-the-fmp-etf-sector-weighting-api-provides-a-breakdown-of-the-percentage-of-an-etf's-assets-that-are-invested-in-each-sector.-for-example,-an-investor-may-want-to-invest-in-an-etf-that-has-a-high-exposure-to-the-technology-sector-if-they-believe-that-the-technology-sector-is-poised-for-growth.)
156. [Access the latest disclosures from mutual funds and ETFs with the FMP Mutual Fund & ETF Disclosure API. This API provides updates on filings, changes in holdings, and other critical disclosure data for mutual funds and ETFs.](#156-access-the-latest-disclosures-from-mutual-funds-and-etfs-with-the-fmp-mutual-fund-and-etf-disclosure-api.-this-api-provides-updates-on-filings,-changes-in-holdings,-and-other-critical-disclosure-data-for-mutual-funds-and-etfs.)
157. [Access comprehensive disclosure data for mutual funds with the FMP Mutual Fund Disclosures API. Analyze recent filings, balance sheets, and financial reports to gain insights into mutual fund portfolios.](#157-access-comprehensive-disclosure-data-for-mutual-funds-with-the-fmp-mutual-fund-disclosures-api.-analyze-recent-filings,-balance-sheets,-and-financial-reports-to-gain-insights-into-mutual-fund-portfolios.)
158. [Easily search for mutual fund and ETF disclosures by name using the Mutual Fund & ETF Disclosure Name Search API. This API allows you to find specific reports and filings based on the fund or ETF name, providing essential details like CIK number, entity information, and reporting file number.](#158-easily-search-for-mutual-fund-and-etf-disclosures-by-name-using-the-mutual-fund-and-etf-disclosure-name-search-api.-this-api-allows-you-to-find-specific-reports-and-filings-based-on-the-fund-or-etf-name,-providing-essential-details-like-cik-number,-entity-information,-and-reporting-file-number.)
159. [Retrieve detailed disclosures for mutual funds and ETFs based on filing dates with the FMP Fund & ETF Disclosures by Date API. Stay current with the latest filings and track regulatory updates effectively.](#159-retrieve-detailed-disclosures-for-mutual-funds-and-etfs-based-on-filing-dates-with-the-fmp-fund-and-etf-disclosures-by-date-api.-stay-current-with-the-latest-filings-and-track-regulatory-updates-effectively.)
160. [Stay up-to-date with the most recent 8-K filings from publicly traded companies using the FMP Latest 8-K SEC Filings API. Get real-time access to significant company events such as mergers, acquisitions, leadership changes, and other material events that may impact the market.](#160-stay-up-to-date-with-the-most-recent-8-k-filings-from-publicly-traded-companies-using-the-fmp-latest-8-k-sec-filings-api.-get-real-time-access-to-significant-company-events-such-as-mergers,-acquisitions,-leadership-changes,-and-other-material-events-that-may-impact-the-market.)
161. [Stay updated with the most recent SEC filings from publicly traded companies using the FMP Latest SEC Filings API. Access essential regulatory documents, including financial statements, annual reports, 8-K, 10-K, and 10-Q forms.](#161-stay-updated-with-the-most-recent-sec-filings-from-publicly-traded-companies-using-the-fmp-latest-sec-filings-api.-access-essential-regulatory-documents,-including-financial-statements,-annual-reports,-8-k,-10-k,-and-10-q-forms.)
162. [Search for specific SEC filings by form type with the FMP SEC Filings By Form Type API. Retrieve filings such as 10-K, 10-Q, 8-K, and others, filtered by the exact type of document you're looking for.](#162-search-for-specific-sec-filings-by-form-type-with-the-fmp-sec-filings-by-form-type-api.-retrieve-filings-such-as-10-k,-10-q,-8-k,-and-others,-filtered-by-the-exact-type-of-document-you're-looking-for.)
163. [Search and retrieve SEC filings by company symbol using the FMP SEC Filings By Symbol API. Gain direct access to regulatory filings such as 8-K, 10-K, and 10-Q reports for publicly traded companies.](#163-search-and-retrieve-sec-filings-by-company-symbol-using-the-fmp-sec-filings-by-symbol-api.-gain-direct-access-to-regulatory-filings-such-as-8-k,-10-k,-and-10-q-reports-for-publicly-traded-companies.)
164. [Search for SEC filings using the FMP SEC Filings By CIK API. Access detailed regulatory filings by Central Index Key (CIK) number, enabling you to track all filings related to a specific company or entity.](#164-search-for-sec-filings-using-the-fmp-sec-filings-by-cik-api.-access-detailed-regulatory-filings-by-central-index-key-(cik)-number,-enabling-you-to-track-all-filings-related-to-a-specific-company-or-entity.)
165. [Search for SEC filings by company or entity name using the FMP SEC Filings By Name API. Quickly retrieve official filings for any organization based on its name.](#165-search-for-sec-filings-by-company-or-entity-name-using-the-fmp-sec-filings-by-name-api.-quickly-retrieve-official-filings-for-any-organization-based-on-its-name.)
166. [Find company information and regulatory filings using a stock symbol with the FMP SEC Filings Company Search By Symbol API. Quickly access essential company details based on stock ticker symbols.](#166-find-company-information-and-regulatory-filings-using-a-stock-symbol-with-the-fmp-sec-filings-company-search-by-symbol-api.-quickly-access-essential-company-details-based-on-stock-ticker-symbols.)
167. [Easily find company information using a CIK (Central Index Key) with the FMP SEC Filings Company Search By CIK API. Access essential company details and filings linked to a specific CIK number.](#167-easily-find-company-information-using-a-cik-(central-index-key)-with-the-fmp-sec-filings-company-search-by-cik-api.-access-essential-company-details-and-filings-linked-to-a-specific-cik-number.)
168. [Retrieve detailed company profiles, including business descriptions, executive details, contact information, and financial data with the FMP SEC Company Full Profile API.](#168-retrieve-detailed-company-profiles,-including-business-descriptions,-executive-details,-contact-information,-and-financial-data-with-the-fmp-sec-company-full-profile-api.)
169. [Retrieve a comprehensive list of industry classifications, including Standard Industrial Classification (SIC) codes and industry titles with the FMP Industry Classification List API.](#169-retrieve-a-comprehensive-list-of-industry-classifications,-including-standard-industrial-classification-(sic)-codes-and-industry-titles-with-the-fmp-industry-classification-list-api.)
170. [Search and retrieve industry classification details for companies, including SIC codes, industry titles, and business information, with the FMP Industry Classification Search API.](#170-search-and-retrieve-industry-classification-details-for-companies,-including-sic-codes,-industry-titles,-and-business-information,-with-the-fmp-industry-classification-search-api.)
171. [Access comprehensive industry classification data for companies across all sectors with the FMP All Industry Classification API. Retrieve key details such as SIC codes, industry titles, and business contact information.](#171-access-comprehensive-industry-classification-data-for-companies-across-all-sectors-with-the-fmp-all-industry-classification-api.-retrieve-key-details-such-as-sic-codes,-industry-titles,-and-business-contact-information.)
172. [Access the latest insider trading activity using the Latest Insider Trading API. Track which company insiders are buying or selling stocks and analyze their transactions.](#172-access-the-latest-insider-trading-activity-using-the-latest-insider-trading-api.-track-which-company-insiders-are-buying-or-selling-stocks-and-analyze-their-transactions.)
173. [Search insider trading activity by company or symbol using the Search Insider Trades API. Find specific trades made by corporate insiders, including executives and directors.](#173-search-insider-trading-activity-by-company-or-symbol-using-the-search-insider-trades-api.-find-specific-trades-made-by-corporate-insiders,-including-executives-and-directors.)
174. [Search for insider trading activity by reporting name using the Search Insider Trades by Reporting Name API. Track trading activities of specific individuals or groups involved in corporate insider transactions.](#174-search-for-insider-trading-activity-by-reporting-name-using-the-search-insider-trades-by-reporting-name-api.-track-trading-activities-of-specific-individuals-or-groups-involved-in-corporate-insider-transactions.)
175. [Access a comprehensive list of insider transaction types with the All Insider Transaction Types API. This API provides details on various transaction actions, including purchases, sales, and other corporate actions involving insider trading.](#175-access-a-comprehensive-list-of-insider-transaction-types-with-the-all-insider-transaction-types-api.-this-api-provides-details-on-various-transaction-actions,-including-purchases,-sales,-and-other-corporate-actions-involving-insider-trading.)
176. [Analyze insider trading activity with the Insider Trade Statistics API. This API provides key statistics on insider transactions, including total purchases, sales, and trends for specific companies or stock symbols.](#176-analyze-insider-trading-activity-with-the-insider-trade-statistics-api.-this-api-provides-key-statistics-on-insider-transactions,-including-total-purchases,-sales,-and-trends-for-specific-companies-or-stock-symbols.)
177. [Track changes in stock ownership during acquisitions using the Acquisition Ownership API. This API provides detailed information on how mergers, takeovers, or beneficial ownership changes impact the stock ownership structure of a company.](#177-track-changes-in-stock-ownership-during-acquisitions-using-the-acquisition-ownership-api.-this-api-provides-detailed-information-on-how-mergers,-takeovers,-or-beneficial-ownership-changes-impact-the-stock-ownership-structure-of-a-company.)
178. [Retrieve a comprehensive list of stock market indexes across global exchanges using the FMP Stock Market Indexes List API. This API provides essential information such as the symbol, name, exchange, and currency for each index, helping analysts and investors keep track of various market benchmarks.](#178-retrieve-a-comprehensive-list-of-stock-market-indexes-across-global-exchanges-using-the-fmp-stock-market-indexes-list-api.-this-api-provides-essential-information-such-as-the-symbol,-name,-exchange,-and-currency-for-each-index,-helping-analysts-and-investors-keep-track-of-various-market-benchmarks.)
179. [Access real-time stock index quotes with the Stock Index Quote API. Stay updated with the latest price changes, daily highs and lows, volume, and other key metrics for major stock indices around the world.](#179-access-real-time-stock-index-quotes-with-the-stock-index-quote-api.-stay-updated-with-the-latest-price-changes,-daily-highs-and-lows,-volume,-and-other-key-metrics-for-major-stock-indices-around-the-world.)
180. [Access concise stock index quotes with the Stock Index Short Quote API. This API provides a snapshot of the current price, change, and volume for stock indexes, making it ideal for users who need a quick overview of market movements.](#180-access-concise-stock-index-quotes-with-the-stock-index-short-quote-api.-this-api-provides-a-snapshot-of-the-current-price,-change,-and-volume-for-stock-indexes,-making-it-ideal-for-users-who-need-a-quick-overview-of-market-movements.)
181. [Retrieve end-of-day historical prices for stock indexes using the Historical Price Data API. This API provides essential data such as date, price, and volume, enabling detailed analysis of price movements over time.](#181-retrieve-end-of-day-historical-prices-for-stock-indexes-using-the-historical-price-data-api.-this-api-provides-essential-data-such-as-date,-price,-and-volume,-enabling-detailed-analysis-of-price-movements-over-time.)
182. [Access full historical end-of-day prices for stock indexes using the Detailed Historical Price Data API. This API provides comprehensive information, including open, high, low, close prices, volume, and additional metrics for detailed financial analysis.](#182-access-full-historical-end-of-day-prices-for-stock-indexes-using-the-detailed-historical-price-data-api.-this-api-provides-comprehensive-information,-including-open,-high,-low,-close-prices,-volume,-and-additional-metrics-for-detailed-financial-analysis.)
183. [Retrieve 1-minute interval intraday data for stock indexes using the Intraday 1-Minute Price Data API. This API provides granular price information, helping users track short-term price movements and trading volume within each minute.](#183-retrieve-1-minute-interval-intraday-data-for-stock-indexes-using-the-intraday-1-minute-price-data-api.-this-api-provides-granular-price-information,-helping-users-track-short-term-price-movements-and-trading-volume-within-each-minute.)
184. [Retrieve 5-minute interval intraday price data for stock indexes using the Intraday 5-Minute Price Data API. This API provides crucial insights into price movements and trading volume within 5-minute windows, ideal for traders who require short-term data.](#184-retrieve-5-minute-interval-intraday-price-data-for-stock-indexes-using-the-intraday-5-minute-price-data-api.-this-api-provides-crucial-insights-into-price-movements-and-trading-volume-within-5-minute-windows,-ideal-for-traders-who-require-short-term-data.)
185. [Access 1-hour interval intraday data for stock indexes using the Intraday 1-Hour Price Data API. This API provides detailed price movements and volume within hourly intervals, making it ideal for tracking medium-term market trends during the trading day.](#185-access-1-hour-interval-intraday-data-for-stock-indexes-using-the-intraday-1-hour-price-data-api.-this-api-provides-detailed-price-movements-and-volume-within-hourly-intervals,-making-it-ideal-for-tracking-medium-term-market-trends-during-the-trading-day.)
186. [Access detailed data on the S&P 500 index using the S&P 500 Index API. Track the performance and key information of the companies that make up this major stock market index.](#186-access-detailed-data-on-the-sandp-500-index-using-the-sandp-500-index-api.-track-the-performance-and-key-information-of-the-companies-that-make-up-this-major-stock-market-index.)
187. [Access comprehensive data for the Nasdaq index with the Nasdaq Index API. Monitor real-time movements and track the historical performance of companies listed on this prominent stock exchange.](#187-access-comprehensive-data-for-the-nasdaq-index-with-the-nasdaq-index-api.-monitor-real-time-movements-and-track-the-historical-performance-of-companies-listed-on-this-prominent-stock-exchange.)
188. [Access data on the Dow Jones Industrial Average using the Dow Jones API. Track current values, analyze trends, and get detailed information about the companies that make up this important stock index.](#188-access-data-on-the-dow-jones-industrial-average-using-the-dow-jones-api.-track-current-values,-analyze-trends,-and-get-detailed-information-about-the-companies-that-make-up-this-important-stock-index.)
189. [Retrieve historical data for the S&P 500 index using the Historical S&P 500 API. Analyze past changes in the index, including additions and removals of companies, to understand trends and performance over time.](#189-retrieve-historical-data-for-the-sandp-500-index-using-the-historical-sandp-500-api.-analyze-past-changes-in-the-index,-including-additions-and-removals-of-companies,-to-understand-trends-and-performance-over-time.)
190. [Access historical data for the Nasdaq index using the Historical Nasdaq API. Analyze changes in the index composition and view how it has evolved over time, including company additions and removals.](#190-access-historical-data-for-the-nasdaq-index-using-the-historical-nasdaq-api.-analyze-changes-in-the-index-composition-and-view-how-it-has-evolved-over-time,-including-company-additions-and-removals.)
191. [Access historical data for the Dow Jones Industrial Average using the Historical Dow Jones API. Analyze changes in the index’s composition and study its performance across different periods.](#191-access-historical-data-for-the-dow-jones-industrial-average-using-the-historical-dow-jones-api.-analyze-changes-in-the-index’s-composition-and-study-its-performance-across-different-periods.)
192. [Retrieve trading hours for specific stock exchanges using the Global Exchange Market Hours API. Find out the opening and closing times of global exchanges to plan your trading strategies effectively.](#192-retrieve-trading-hours-for-specific-stock-exchanges-using-the-global-exchange-market-hours-api.-find-out-the-opening-and-closing-times-of-global-exchanges-to-plan-your-trading-strategies-effectively.)
193. [Holidays By Exchange API](#193-holidays-by-exchange-api)
194. [All Exchange Market Hours API](#194-all-exchange-market-hours-api)
195. [Access an extensive list of tracked commodities across various sectors, including energy, metals, and agricultural products. The FMP Commodities List API provides essential data on tradable commodities, giving investors the ability to explore market options in real-time.](#195-access-an-extensive-list-of-tracked-commodities-across-various-sectors,-including-energy,-metals,-and-agricultural-products.-the-fmp-commodities-list-api-provides-essential-data-on-tradable-commodities,-giving-investors-the-ability-to-explore-market-options-in-real-time.)
196. [Access real-time price quotes for all commodities traded worldwide with the FMP Global Commodities Quotes API. Track market movements and identify investment opportunities with comprehensive price data.](#196-access-real-time-price-quotes-for-all-commodities-traded-worldwide-with-the-fmp-global-commodities-quotes-api.-track-market-movements-and-identify-investment-opportunities-with-comprehensive-price-data.)
197. [Get fast and accurate quotes for commodities with the FMP Commodities Quick Quote API. Instantly access the current price, recent changes, and trading volume for various commodities in real-time.](#197-get-fast-and-accurate-quotes-for-commodities-with-the-fmp-commodities-quick-quote-api.-instantly-access-the-current-price,-recent-changes,-and-trading-volume-for-various-commodities-in-real-time.)
198. [Access historical end-of-day prices for various commodities with the FMP Historical Commodities Price API. Analyze past price movements, trading volume, and trends to support informed decision-making.](#198-access-historical-end-of-day-prices-for-various-commodities-with-the-fmp-historical-commodities-price-api.-analyze-past-price-movements,-trading-volume,-and-trends-to-support-informed-decision-making.)
199. [Access full historical end-of-day price data for commodities with the FMP Comprehensive Commodities Price API. This API enables users to analyze long-term price trends, patterns, and market movements in great detail.](#199-access-full-historical-end-of-day-price-data-for-commodities-with-the-fmp-comprehensive-commodities-price-api.-this-api-enables-users-to-analyze-long-term-price-trends,-patterns,-and-market-movements-in-great-detail.)
200. [Track real-time, short-term price movements for commodities with the FMP 1-Minute Interval Commodities Chart API. This API provides detailed 1-minute interval data, enabling precise monitoring of intraday market changes.](#200-track-real-time,-short-term-price-movements-for-commodities-with-the-fmp-1-minute-interval-commodities-chart-api.-this-api-provides-detailed-1-minute-interval-data,-enabling-precise-monitoring-of-intraday-market-changes.)
201. [Monitor short-term price movements with the FMP 5-Minute Interval Commodities Chart API. This API provides detailed 5-minute interval data, enabling users to track near-term price trends for more strategic trading and investment decisions.](#201-monitor-short-term-price-movements-with-the-fmp-5-minute-interval-commodities-chart-api.-this-api-provides-detailed-5-minute-interval-data,-enabling-users-to-track-near-term-price-trends-for-more-strategic-trading-and-investment-decisions.)
202. [Monitor hourly price movements and trends with the FMP 1-Hour Interval Commodities Chart API. This API provides hourly data, offering a detailed look at price fluctuations throughout the trading day to support mid-term trading strategies and market analysis.](#202-monitor-hourly-price-movements-and-trends-with-the-fmp-1-hour-interval-commodities-chart-api.-this-api-provides-hourly-data,-offering-a-detailed-look-at-price-fluctuations-throughout-the-trading-day-to-support-mid-term-trading-strategies-and-market-analysis.)
203. [Estimate the intrinsic value of a company with the FMP Discounted Cash Flow Valuation API. Calculate the DCF valuation based on expected future cash flows and discount rates.](#203-estimate-the-intrinsic-value-of-a-company-with-the-fmp-discounted-cash-flow-valuation-api.-calculate-the-dcf-valuation-based-on-expected-future-cash-flows-and-discount-rates.)
204. [Analyze a company’s value with the FMP Levered Discounted Cash Flow (DCF) API, which incorporates the impact of debt. This API provides post-debt company valuation, offering investors a more accurate measure of a company's true worth by accounting for its debt obligations.](#204-analyze-a-company’s-value-with-the-fmp-levered-discounted-cash-flow-(dcf)-api,-which-incorporates-the-impact-of-debt.-this-api-provides-post-debt-company-valuation,-offering-investors-a-more-accurate-measure-of-a-company's-true-worth-by-accounting-for-its-debt-obligations.)
205. [Run a tailored Discounted Cash Flow (DCF) analysis using the FMP Custom DCF Advanced API. With detailed inputs, this API allows users to fine-tune their assumptions and variables, offering a more personalized and precise valuation for a company.](#205-run-a-tailored-discounted-cash-flow-(dcf)-analysis-using-the-fmp-custom-dcf-advanced-api.-with-detailed-inputs,-this-api-allows-users-to-fine-tune-their-assumptions-and-variables,-offering-a-more-personalized-and-precise-valuation-for-a-company.)
206. [Run a tailored Discounted Cash Flow (DCF) analysis using the FMP Custom DCF Advanced API. With detailed inputs, this API allows users to fine-tune their assumptions and variables, offering a more personalized and precise valuation for a company.](#206-run-a-tailored-discounted-cash-flow-(dcf)-analysis-using-the-fmp-custom-dcf-advanced-api.-with-detailed-inputs,-this-api-allows-users-to-fine-tune-their-assumptions-and-variables,-offering-a-more-personalized-and-precise-valuation-for-a-company.)
207. [Access a comprehensive list of all currency pairs traded on the forex market with the FMP Forex Currency Pairs API. Analyze and track the performance of currency pairs to make informed investment decisions.](#207-access-a-comprehensive-list-of-all-currency-pairs-traded-on-the-forex-market-with-the-fmp-forex-currency-pairs-api.-analyze-and-track-the-performance-of-currency-pairs-to-make-informed-investment-decisions.)
208. [Access real-time forex quotes for currency pairs with the Forex Quote API. Retrieve up-to-date information on exchange rates and price changes to help monitor market movements.](#208-access-real-time-forex-quotes-for-currency-pairs-with-the-forex-quote-api.-retrieve-up-to-date-information-on-exchange-rates-and-price-changes-to-help-monitor-market-movements.)
209. [Quickly access concise forex pair quotes with the Forex Quote Snapshot API. Get a fast look at live currency exchange rates, price changes, and volume in real time.](#209-quickly-access-concise-forex-pair-quotes-with-the-forex-quote-snapshot-api.-get-a-fast-look-at-live-currency-exchange-rates,-price-changes,-and-volume-in-real-time.)
210. [Access historical end-of-day forex prices with the Historical Forex Light Chart API. Track long-term price trends across different currency pairs to enhance your trading and analysis strategies.](#210-access-historical-end-of-day-forex-prices-with-the-historical-forex-light-chart-api.-track-long-term-price-trends-across-different-currency-pairs-to-enhance-your-trading-and-analysis-strategies.)
211. [Access comprehensive historical end-of-day forex price data with the Full Historical Forex Chart API. Gain detailed insights into currency pair movements, including open, high, low, close (OHLC) prices, volume, and percentage changes.](#211-access-comprehensive-historical-end-of-day-forex-price-data-with-the-full-historical-forex-chart-api.-gain-detailed-insights-into-currency-pair-movements,-including-open,-high,-low,-close-(ohlc)-prices,-volume,-and-percentage-changes.)
212. [Access real-time 1-minute intraday forex data with the 1-Minute Forex Interval Chart API. Track short-term price movements for precise, up-to-the-minute insights on currency pair fluctuations.](#212-access-real-time-1-minute-intraday-forex-data-with-the-1-minute-forex-interval-chart-api.-track-short-term-price-movements-for-precise,-up-to-the-minute-insights-on-currency-pair-fluctuations.)
213. [Track short-term forex trends with the 5-Minute Forex Interval Chart API. Access detailed 5-minute intraday data to monitor currency pair price movements and market conditions in near real-time.](#213-track-short-term-forex-trends-with-the-5-minute-forex-interval-chart-api.-access-detailed-5-minute-intraday-data-to-monitor-currency-pair-price-movements-and-market-conditions-in-near-real-time.)
214. [Track forex price movements over the trading day with the 1-Hour Forex Interval Chart API. This tool provides hourly intraday data for currency pairs, giving a detailed view of trends and market shifts.](#214-track-forex-price-movements-over-the-trading-day-with-the-1-hour-forex-interval-chart-api.-this-tool-provides-hourly-intraday-data-for-currency-pairs,-giving-a-detailed-view-of-trends-and-market-shifts.)
215. [Access a comprehensive list of all cryptocurrencies traded on exchanges worldwide with the FMP Cryptocurrencies Overview API. Get detailed information on each cryptocurrency to inform your investment strategies.](#215-access-a-comprehensive-list-of-all-cryptocurrencies-traded-on-exchanges-worldwide-with-the-fmp-cryptocurrencies-overview-api.-get-detailed-information-on-each-cryptocurrency-to-inform-your-investment-strategies.)
216. [Access real-time quotes for all cryptocurrencies with the FMP Full Cryptocurrency Quote API. Obtain comprehensive price data including current, high, low, and open prices.](#216-access-real-time-quotes-for-all-cryptocurrencies-with-the-fmp-full-cryptocurrency-quote-api.-obtain-comprehensive-price-data-including-current,-high,-low,-and-open-prices.)
217. [Access real-time cryptocurrency quotes with the FMP Cryptocurrency Quick Quote API. Get a concise overview of current crypto prices, changes, and trading volume for a wide range of digital assets.](#217-access-real-time-cryptocurrency-quotes-with-the-fmp-cryptocurrency-quick-quote-api.-get-a-concise-overview-of-current-crypto-prices,-changes,-and-trading-volume-for-a-wide-range-of-digital-assets.)
218. [Access historical end-of-day prices for a variety of cryptocurrencies with the Historical Cryptocurrency Price Snapshot API. Track trends in price and trading volume over time to better understand market behavior.](#218-access-historical-end-of-day-prices-for-a-variety-of-cryptocurrencies-with-the-historical-cryptocurrency-price-snapshot-api.-track-trends-in-price-and-trading-volume-over-time-to-better-understand-market-behavior.)
219. [Access comprehensive end-of-day (EOD) price data for cryptocurrencies with the Full Historical Cryptocurrency Data API. Analyze long-term price trends, market movements, and trading volumes to inform strategic decisions.](#219-access-comprehensive-end-of-day-(eod)-price-data-for-cryptocurrencies-with-the-full-historical-cryptocurrency-data-api.-analyze-long-term-price-trends,-market-movements,-and-trading-volumes-to-inform-strategic-decisions.)
220. [Get real-time, 1-minute interval price data for cryptocurrencies with the 1-Minute Cryptocurrency Intraday Data API. Monitor short-term price fluctuations and trading volume to stay updated on market movements.](#220-get-real-time,-1-minute-interval-price-data-for-cryptocurrencies-with-the-1-minute-cryptocurrency-intraday-data-api.-monitor-short-term-price-fluctuations-and-trading-volume-to-stay-updated-on-market-movements.)
221. [Analyze short-term price trends with the 5-Minute Interval Cryptocurrency Data API. Access real-time, intraday price data for cryptocurrencies to monitor rapid market movements and optimize trading strategies.](#221-analyze-short-term-price-trends-with-the-5-minute-interval-cryptocurrency-data-api.-access-real-time,-intraday-price-data-for-cryptocurrencies-to-monitor-rapid-market-movements-and-optimize-trading-strategies.)
222. [Access detailed 1-hour intraday price data for cryptocurrencies with the 1-Hour Interval Cryptocurrency Data API. Track hourly price movements to gain insights into market trends and make informed trading decisions throughout the day.](#222-access-detailed-1-hour-intraday-price-data-for-cryptocurrencies-with-the-1-hour-interval-cryptocurrency-data-api.-track-hourly-price-movements-to-gain-insights-into-market-trends-and-make-informed-trading-decisions-throughout-the-day.)
223. [Access the latest financial disclosures from U.S. Senate members with the FMP Latest Senate Financial Disclosures API. Track recent trades, asset ownership, and transaction details for enhanced transparency in government financial activities.](#223-access-the-latest-financial-disclosures-from-u.s.-senate-members-with-the-fmp-latest-senate-financial-disclosures-api.-track-recent-trades,-asset-ownership,-and-transaction-details-for-enhanced-transparency-in-government-financial-activities.)
224. [Access real-time financial disclosures from U.S. House members with the FMP Latest House Financial Disclosures API. Track recent trades, asset ownership, and financial holdings for enhanced visibility into political figures' financial activities.](#224-access-real-time-financial-disclosures-from-u.s.-house-members-with-the-fmp-latest-house-financial-disclosures-api.-track-recent-trades,-asset-ownership,-and-financial-holdings-for-enhanced-visibility-into-political-figures'-financial-activities.)
225. [Monitor the trading activity of US Senators with the FMP Senate Trading Activity API. Access detailed information on trades made by Senators, including trade dates, assets, amounts, and potential conflicts of interest.](#225-monitor-the-trading-activity-of-us-senators-with-the-fmp-senate-trading-activity-api.-access-detailed-information-on-trades-made-by-senators,-including-trade-dates,-assets,-amounts,-and-potential-conflicts-of-interest.)
226. [Senate Trades By Name API](#226-senate-trades-by-name-api)
227. [Track the financial trades made by U.S. House members and their families with the FMP U.S. House Trades API. Access real-time information on stock sales, purchases, and other investment activities to gain insight into their financial decisions.](#227-track-the-financial-trades-made-by-u.s.-house-members-and-their-families-with-the-fmp-u.s.-house-trades-api.-access-real-time-information-on-stock-sales,-purchases,-and-other-investment-activities-to-gain-insight-into-their-financial-decisions.)
228. [House Trades By Name API](#228-house-trades-by-name-api)
229. [Align your investments with your values using the FMP ESG Investment Search API. Discover companies and funds based on Environmental, Social, and Governance (ESG) scores, performance, controversies, and business involvement criteria.](#229-align-your-investments-with-your-values-using-the-fmp-esg-investment-search-api.-discover-companies-and-funds-based-on-environmental,-social,-and-governance-(esg)-scores,-performance,-controversies,-and-business-involvement-criteria.)
230. [Access comprehensive ESG ratings for companies and funds with the FMP ESG Ratings API. Make informed investment decisions based on environmental, social, and governance (ESG) performance data.](#230-access-comprehensive-esg-ratings-for-companies-and-funds-with-the-fmp-esg-ratings-api.-make-informed-investment-decisions-based-on-environmental,-social,-and-governance-(esg)-performance-data.)
231. [Evaluate the ESG performance of companies and funds with the FMP ESG Benchmark Comparison API. Compare ESG leaders and laggards within industries to make informed and responsible investment decisions.](#231-evaluate-the-esg-performance-of-companies-and-funds-with-the-fmp-esg-benchmark-comparison-api.-compare-esg-leaders-and-laggards-within-industries-to-make-informed-and-responsible-investment-decisions.)
232. [Access comprehensive Commitment of Traders (COT) reports with the FMP COT Report API. This API provides detailed information about long and short positions across various sectors, helping you assess market sentiment and track positions in commodities, indices, and financial instruments.](#232-access-comprehensive-commitment-of-traders-(cot)-reports-with-the-fmp-cot-report-api.-this-api-provides-detailed-information-about-long-and-short-positions-across-various-sectors,-helping-you-assess-market-sentiment-and-track-positions-in-commodities,-indices,-and-financial-instruments.)
233. [Gain in-depth insights into market sentiment with the FMP COT Report Analysis API. Analyze the Commitment of Traders (COT) reports for a specific date range to evaluate market dynamics, sentiment, and potential reversals across various sectors.](#233-gain-in-depth-insights-into-market-sentiment-with-the-fmp-cot-report-analysis-api.-analyze-the-commitment-of-traders-(cot)-reports-for-a-specific-date-range-to-evaluate-market-dynamics,-sentiment,-and-potential-reversals-across-various-sectors.)
234. [Access a comprehensive list of available Commitment of Traders (COT) reports by commodity or futures contract using the FMP COT Report List API. This API provides an overview of different market segments, allowing users to retrieve and explore COT reports for a wide variety of commodities and financial instruments.](#234-access-a-comprehensive-list-of-available-commitment-of-traders-(cot)-reports-by-commodity-or-futures-contract-using-the-fmp-cot-report-list-api.-this-api-provides-an-overview-of-different-market-segments,-allowing-users-to-retrieve-and-explore-cot-reports-for-a-wide-variety-of-commodities-and-financial-instruments.)
235. [Discover the most recent crowdfunding campaigns with the FMP Latest Crowdfunding Campaigns API. Stay informed on which companies and projects are actively raising funds, their financial details, and offering terms.](#235-discover-the-most-recent-crowdfunding-campaigns-with-the-fmp-latest-crowdfunding-campaigns-api.-stay-informed-on-which-companies-and-projects-are-actively-raising-funds,-their-financial-details,-and-offering-terms.)
236. [Search for crowdfunding campaigns by company name, campaign name, or platform with the FMP Crowdfunding Campaign Search API. Access detailed information to track and analyze crowdfunding activities.](#236-search-for-crowdfunding-campaigns-by-company-name,-campaign-name,-or-platform-with-the-fmp-crowdfunding-campaign-search-api.-access-detailed-information-to-track-and-analyze-crowdfunding-activities.)
237. [Access detailed information on all crowdfunding campaigns launched by a specific company with the FMP Crowdfunding By CIK API.](#237-access-detailed-information-on-all-crowdfunding-campaigns-launched-by-a-specific-company-with-the-fmp-crowdfunding-by-cik-api.)
238. [Stay informed about the latest equity offerings with the FMP Equity Offering Updates API. Track new shares being issued by companies and get insights into exempt offerings and amendments.](#238-stay-informed-about-the-latest-equity-offerings-with-the-fmp-equity-offering-updates-api.-track-new-shares-being-issued-by-companies-and-get-insights-into-exempt-offerings-and-amendments.)
239. [Easily search for equity offerings by company name or stock symbol with the FMP Equity Offering Search API. Access detailed information about recent share issuances to stay informed on company fundraising activities.](#239-easily-search-for-equity-offerings-by-company-name-or-stock-symbol-with-the-fmp-equity-offering-search-api.-access-detailed-information-about-recent-share-issuances-to-stay-informed-on-company-fundraising-activities.)
240. [Access detailed information on equity offerings announced by specific companies with the FMP Company Equity Offerings by CIK API. Track offering activity and identify potential investment opportunities.](#240-access-detailed-information-on-equity-offerings-announced-by-specific-companies-with-the-fmp-company-equity-offerings-by-cik-api.-track-offering-activity-and-identify-potential-investment-opportunities.)
241. [The FMP Profile Bulk API allows users to retrieve comprehensive company profile data in bulk. Access essential information, such as company details, stock price, market cap, sector, industry, and more for multiple companies in a single request.](#241-the-fmp-profile-bulk-api-allows-users-to-retrieve-comprehensive-company-profile-data-in-bulk.-access-essential-information,-such-as-company-details,-stock-price,-market-cap,-sector,-industry,-and-more-for-multiple-companies-in-a-single-request.)
242. [The FMP Rating Bulk API provides users with comprehensive rating data for multiple stocks in a single request. Retrieve key financial ratings and recommendations such as overall ratings, DCF recommendations, and more for multiple companies at once.](#242-the-fmp-rating-bulk-api-provides-users-with-comprehensive-rating-data-for-multiple-stocks-in-a-single-request.-retrieve-key-financial-ratings-and-recommendations-such-as-overall-ratings,-dcf-recommendations,-and-more-for-multiple-companies-at-once.)
243. [The FMP DCF Bulk API enables users to quickly retrieve discounted cash flow (DCF) valuations for multiple symbols in one request. Access the implied price movement and percentage differences for all listed companies.](#243-the-fmp-dcf-bulk-api-enables-users-to-quickly-retrieve-discounted-cash-flow-(dcf)-valuations-for-multiple-symbols-in-one-request.-access-the-implied-price-movement-and-percentage-differences-for-all-listed-companies.)
244. [The FMP Scores Bulk API allows users to quickly retrieve a wide range of key financial scores and metrics for multiple symbols. These scores provide valuable insights into company performance, financial health, and operational efficiency.](#244-the-fmp-scores-bulk-api-allows-users-to-quickly-retrieve-a-wide-range-of-key-financial-scores-and-metrics-for-multiple-symbols.-these-scores-provide-valuable-insights-into-company-performance,-financial-health,-and-operational-efficiency.)
245. [The Price Target Summary Bulk API provides a comprehensive overview of price targets for all listed symbols over multiple timeframes. With this API, users can quickly retrieve price target data, helping investors and analysts compare current prices to projected targets across different periods.](#245-the-price-target-summary-bulk-api-provides-a-comprehensive-overview-of-price-targets-for-all-listed-symbols-over-multiple-timeframes.-with-this-api,-users-can-quickly-retrieve-price-target-data,-helping-investors-and-analysts-compare-current-prices-to-projected-targets-across-different-periods.)
246. [The ETF Holder Bulk API allows users to quickly retrieve detailed information about the assets and shares held by Exchange-Traded Funds (ETFs). This API provides insights into the weight each asset carries within the ETF, along with key financial information related to these holdings.](#246-the-etf-holder-bulk-api-allows-users-to-quickly-retrieve-detailed-information-about-the-assets-and-shares-held-by-exchange-traded-funds-(etfs).-this-api-provides-insights-into-the-weight-each-asset-carries-within-the-etf,-along-with-key-financial-information-related-to-these-holdings.)
247. [The Upgrades Downgrades Consensus Bulk API provides a comprehensive view of analyst ratings across all symbols. Retrieve bulk data for analyst upgrades, downgrades, and consensus recommendations to gain insights into the market's outlook on individual stocks.](#247-the-upgrades-downgrades-consensus-bulk-api-provides-a-comprehensive-view-of-analyst-ratings-across-all-symbols.-retrieve-bulk-data-for-analyst-upgrades,-downgrades,-and-consensus-recommendations-to-gain-insights-into-the-market's-outlook-on-individual-stocks.)
248. [The Key Metrics TTM Bulk API allows users to retrieve trailing twelve months (TTM) data for all companies available in the database. The API provides critical financial ratios and metrics based on each company’s latest financial report, offering insights into company performance and financial health.](#248-the-key-metrics-ttm-bulk-api-allows-users-to-retrieve-trailing-twelve-months-(ttm)-data-for-all-companies-available-in-the-database.-the-api-provides-critical-financial-ratios-and-metrics-based-on-each-company’s-latest-financial-report,-offering-insights-into-company-performance-and-financial-health.)
249. [The Ratios TTM Bulk API offers an efficient way to retrieve trailing twelve months (TTM) financial ratios for stocks. It provides users with detailed insights into a company’s profitability, liquidity, efficiency, leverage, and valuation ratios, all based on the most recent financial report.](#249-the-ratios-ttm-bulk-api-offers-an-efficient-way-to-retrieve-trailing-twelve-months-(ttm)-financial-ratios-for-stocks.-it-provides-users-with-detailed-insights-into-a-company’s-profitability,-liquidity,-efficiency,-leverage,-and-valuation-ratios,-all-based-on-the-most-recent-financial-report.)
250. [The Stock Peers Bulk API allows you to quickly retrieve a comprehensive list of peer companies for all stocks in the database. By accessing this data, you can easily compare a stock’s performance with its closest competitors or similar companies within the same industry or sector.](#250-the-stock-peers-bulk-api-allows-you-to-quickly-retrieve-a-comprehensive-list-of-peer-companies-for-all-stocks-in-the-database.-by-accessing-this-data,-you-can-easily-compare-a-stock’s-performance-with-its-closest-competitors-or-similar-companies-within-the-same-industry-or-sector.)
251. [The Earnings Surprises Bulk API allows users to retrieve bulk data on annual earnings surprises, enabling quick analysis of which companies have beaten, missed, or met their earnings estimates. This API provides actual versus estimated earnings per share (EPS) for multiple companies at once, offering valuable insights for investors and analysts.](#251-the-earnings-surprises-bulk-api-allows-users-to-retrieve-bulk-data-on-annual-earnings-surprises,-enabling-quick-analysis-of-which-companies-have-beaten,-missed,-or-met-their-earnings-estimates.-this-api-provides-actual-versus-estimated-earnings-per-share-(eps)-for-multiple-companies-at-once,-offering-valuable-insights-for-investors-and-analysts.)
252. [The Bulk Income Statement API allows users to retrieve detailed income statement data in bulk. This API is designed for large-scale data analysis, providing comprehensive insights into a company's financial performance, including revenue, gross profit, expenses, and net income.](#252-the-bulk-income-statement-api-allows-users-to-retrieve-detailed-income-statement-data-in-bulk.-this-api-is-designed-for-large-scale-data-analysis,-providing-comprehensive-insights-into-a-company's-financial-performance,-including-revenue,-gross-profit,-expenses,-and-net-income.)
253. [The Bulk Income Statement Growth API provides access to growth data for income statements across multiple companies. Track and analyze growth trends over time for key financial metrics such as revenue, net income, and operating income, enabling a better understanding of corporate performance trends.](#253-the-bulk-income-statement-growth-api-provides-access-to-growth-data-for-income-statements-across-multiple-companies.-track-and-analyze-growth-trends-over-time-for-key-financial-metrics-such-as-revenue,-net-income,-and-operating-income,-enabling-a-better-understanding-of-corporate-performance-trends.)
254. [The Bulk Balance Sheet Statement API provides comprehensive access to balance sheet data across multiple companies. It enables users to analyze financial positions by retrieving key figures such as total assets, liabilities, and equity. Ideal for comparing the financial health and stability of different companies on a large scale.](#254-the-bulk-balance-sheet-statement-api-provides-comprehensive-access-to-balance-sheet-data-across-multiple-companies.-it-enables-users-to-analyze-financial-positions-by-retrieving-key-figures-such-as-total-assets,-liabilities,-and-equity.-ideal-for-comparing-the-financial-health-and-stability-of-different-companies-on-a-large-scale.)
255. [The Balance Sheet Growth Bulk API allows users to retrieve growth data across multiple companies’ balance sheets, enabling detailed analysis of how financial positions have changed over time.](#255-the-balance-sheet-growth-bulk-api-allows-users-to-retrieve-growth-data-across-multiple-companies’-balance-sheets,-enabling-detailed-analysis-of-how-financial-positions-have-changed-over-time.)
256. [The Cash Flow Statement Bulk API provides access to detailed cash flow reports for a wide range of companies. This API enables users to retrieve bulk cash flow statement data, helping to analyze companies’ operating, investing, and financing activities over time.](#256-the-cash-flow-statement-bulk-api-provides-access-to-detailed-cash-flow-reports-for-a-wide-range-of-companies.-this-api-enables-users-to-retrieve-bulk-cash-flow-statement-data,-helping-to-analyze-companies’-operating,-investing,-and-financing-activities-over-time.)
257. [The Cash Flow Statement Growth Bulk API allows you to retrieve bulk growth data for cash flow statements, enabling you to track changes in cash flows over time. This API is ideal for analyzing the cash flow growth trends of multiple companies simultaneously.](#257-the-cash-flow-statement-growth-bulk-api-allows-you-to-retrieve-bulk-growth-data-for-cash-flow-statements,-enabling-you-to-track-changes-in-cash-flows-over-time.-this-api-is-ideal-for-analyzing-the-cash-flow-growth-trends-of-multiple-companies-simultaneously.)
258. [The EOD Bulk API allows users to retrieve end-of-day stock price data for multiple symbols in bulk. This API is ideal for financial analysts, traders, and investors who need to assess valuations for a large number of companies.](#258-the-eod-bulk-api-allows-users-to-retrieve-end-of-day-stock-price-data-for-multiple-symbols-in-bulk.-this-api-is-ideal-for-financial-analysts,-traders,-and-investors-who-need-to-assess-valuations-for-a-large-number-of-companies.)

---

## 1. Easily find the ticker symbol of any stock with the FMP Stock Symbol Search API. Search by symbol across multiple global markets.

**Endpoint :** `https://financialmodelingprep.com/stable/search-symbol?query=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `query` | `string` | `AAPL` | ✓ |

---

## 2. Search for ticker symbols, company names, and exchange details for equity securities and ETFs listed on various exchanges with the FMP Name Search API. This endpoint is useful for retrieving ticker symbols when you know the full or partial company or asset name but not the symbol identifier.

**Endpoint :** `https://financialmodelingprep.com/stable/search-name?query=AA`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `query` | `string` | `AA` | ✓ |

---

## 3. Easily retrieve the Central Index Key (CIK) for publicly traded companies with the FMP CIK API. Access unique identifiers needed for SEC filings and regulatory documents for a streamlined compliance and financial analysis process.

**Endpoint :** `https://financialmodelingprep.com/stable/search-cik?cik=320193`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `cik` | `string` | `320193` | ✓ |

---

## 4. Easily search and retrieve financial securities information by CUSIP number using the FMP CUSIP API. Find key details such as company name, stock symbol, and market capitalization associated with the CUSIP.

**Endpoint :** `https://financialmodelingprep.com/stable/search-cusip?cusip=037833100`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `cusip` | `string` | `037833100` | ✓ |

---

## 5. Easily search and retrieve the International Securities Identification Number (ISIN) for financial securities using the FMP ISIN API. Find key details such as company name, stock symbol, and market capitalization associated with the ISIN.

**Endpoint :** `https://financialmodelingprep.com/stable/search-isin?isin=US0378331005`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `isin` | `string` | `US0378331005` | ✓ |

---

## 6. Discover stocks that align with your investment strategy using the FMP Stock Screener API. Filter stocks based on market cap, price, volume, beta, sector, country, and more to identify the best opportunities.

**Endpoint :** `https://financialmodelingprep.com/stable/company-screener`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `marketCapMoreThan` | `number` | `1000000` | ✗ |

---

## 7. Search across multiple public exchanges to find where a given stock symbol is listed using the FMP Exchange Variants API. This allows users to quickly identify all the exchanges where a security is actively traded.

**Endpoint :** `https://financialmodelingprep.com/stable/search-exchange-variants?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `symbol` | `string` | `AAPL` | ✓ |

---

## 8. Easily retrieve a comprehensive list of financial symbols with the FMP Company Symbols List API. Access a broad range of stock symbols and other tradable financial instruments from various global exchanges, helping you explore the full range of available securities.

**Endpoint :** `https://financialmodelingprep.com/stable/stock-list`

*Aucun paramètre*

---

## 9. Access a comprehensive list of companies with available financial statements through the FMP Financial Statement Symbols List API. Find companies listed on major global exchanges and obtain up-to-date financial data including income statements, balance sheets, and cash flow statements, are provided.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-statement-symbol-list`

*Aucun paramètre*

---

## 10. Access a comprehensive database of CIK (Central Index Key) numbers for SEC-registered entities with the FMP CIK List API. This endpoint is essential for businesses, financial professionals, and individuals who need quick access to CIK numbers for regulatory compliance, financial transactions, and investment research.

**Endpoint :** `https://financialmodelingprep.com/stable/cik-list?page=0&limit=1000`

*Aucun paramètre*

---

## 11. Stay informed about the latest stock symbol changes with the FMP Stock Symbol Changes API. Track changes due to mergers, acquisitions, stock splits, and name changes to ensure accurate trading and analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/symbol-change`

*Aucun paramètre*

---

## 12. Quickly find ticker symbols and company names for Exchange Traded Funds (ETFs) using the FMP ETF Symbol Search API. This tool simplifies identifying specific ETFs by their name or ticker.

**Endpoint :** `https://financialmodelingprep.com/stable/etf-list`

*Aucun paramètre*

---

## 13. List all actively trading companies and financial instruments with the FMP Actively Trading List API. This endpoint allows users to filter and display securities that are currently being traded on public exchanges, ensuring you access real-time market activity.

**Endpoint :** `https://financialmodelingprep.com/stable/actively-trading-list`

*Aucun paramètre*

---

## 14. Access available earnings transcripts for companies with the FMP Earnings Transcript List API. Retrieve a list of companies with earnings transcripts, along with the total number of transcripts available for each company.

**Endpoint :** `https://financialmodelingprep.com/stable/earnings-transcript-list`

*Aucun paramètre*

---

## 15. Access a complete list of supported stock exchanges using the FMP Available Exchanges API. This API provides a comprehensive overview of global stock exchanges, allowing users to identify where securities are traded and filter data by specific exchanges for further analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/available-exchanges`

*Aucun paramètre*

---

## 16. Access a complete list of industry sectors using the FMP Available Sectors API. This API helps users categorize and filter companies based on their respective sectors, enabling deeper analysis and more focused queries across different industries.

**Endpoint :** `https://financialmodelingprep.com/stable/available-sectors`

*Aucun paramètre*

---

## 17. Access a comprehensive list of industries where stock symbols are available using the FMP Available Industries API. This API helps users filter and categorize companies based on their industry for more focused research and analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/available-industries`

*Aucun paramètre*

---

## 18. Access a comprehensive list of countries where stock symbols are available with the FMP Available Countries API. This API enables users to filter and analyze stock symbols based on the country of origin or the primary market where the securities are traded.

**Endpoint :** `https://financialmodelingprep.com/stable/available-countries`

*Aucun paramètre*

---

## 19. Access detailed company profile data with the FMP Company Profile Data API. This API provides key financial and operational information for a specific stock symbol, including the company's market capitalization, stock price, industry, and much more.

**Endpoint :** `https://financialmodelingprep.com/stable/profile?symbol=AAPL`

*Aucun paramètre*

---

## 20. Retrieve detailed company profile data by CIK (Central Index Key) with the FMP Company Profile by CIK API. This API allows users to search for companies using their unique CIK identifier and access a full range of company data, including stock price, market capitalization, industry, and much more.

**Endpoint :** `https://financialmodelingprep.com/stable/profile-cik?cik=320193`

*Aucun paramètre*

---

## 21. Retrieve detailed information about company-issued notes with the FMP Company Notes API. Access essential data such as CIK number, stock symbol, note title, and the exchange where the notes are listed.

**Endpoint :** `https://financialmodelingprep.com/stable/company-notes?symbol=AAPL`

*Aucun paramètre*

---

## 22. Identify and compare companies within the same sector and market capitalization range using the FMP Stock Peer Comparison API. Gain insights into how a company stacks up against its peers on the same exchange.

**Endpoint :** `https://financialmodelingprep.com/stable/stock-peers?symbol=AAPL`

*Aucun paramètre*

---

## 23. Stay informed with the FMP Delisted Companies API. Access a comprehensive list of companies that have been delisted from US exchanges to avoid trading in risky stocks and identify potential financial troubles.

**Endpoint :** `https://financialmodelingprep.com/stable/delisted-companies?page=0&limit=100`

*Aucun paramètre*

---

## 24. Retrieve detailed workforce information for companies, including employee count, reporting period, and filing date. The FMP Company Employee Count API also provides direct links to official SEC documents for further verification and in-depth research.

**Endpoint :** `https://financialmodelingprep.com/stable/employee-count?symbol=AAPL`

*Aucun paramètre*

---

## 25. Access historical employee count data for a company based on specific reporting periods. The FMP Company Historical Employee Count API provides insights into how a company’s workforce has evolved over time, allowing users to analyze growth trends and operational changes.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-employee-count?symbol=AAPL`

*Aucun paramètre*

---

## 26. Retrieve the market capitalization for a specific company on any given date using the FMP Company Market Capitalization API. This API provides essential data to assess the size and value of a company in the stock market, helping users gauge its overall market standing.

**Endpoint :** `https://financialmodelingprep.com/stable/market-capitalization?symbol=AAPL`

*Aucun paramètre*

---

## 27. Retrieve market capitalization data for multiple companies in a single request with the FMP Batch Market Capitalization API. This API allows users to compare the market size of various companies simultaneously, streamlining the analysis of company valuations.

**Endpoint :** `https://financialmodelingprep.com/stable/market-capitalization-batch?symbols=AAPL,MSFT,GOOG`

*Aucun paramètre*

---

## 28. Access historical market capitalization data for a company using the FMP Historical Market Capitalization API. This API helps track the changes in market value over time, enabling long-term assessments of a company's growth or decline.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-market-capitalization?symbol=AAPL`

*Aucun paramètre*

---

## 29. Understand the liquidity and volatility of a stock with the FMP Company Share Float and Liquidity API. Access the total number of publicly traded shares for any company to make informed investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/shares-float?symbol=AAPL`

*Aucun paramètre*

---

## 30. Access comprehensive shares float data for all available companies with the FMP All Shares Float API. Retrieve critical information such as free float, float shares, and outstanding shares to analyze liquidity across a wide range of companies.

**Endpoint :** `https://financialmodelingprep.com/stable/shares-float-all?page=0&limit=1000`

*Aucun paramètre*

---

## 31. Access real-time data on the latest mergers and acquisitions with the FMP Latest Mergers and Acquisitions API. This API provides key information such as the transaction date, company names, and links to detailed filing information for further analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/mergers-acquisitions-latest?page=0&limit=100`

*Aucun paramètre*

---

## 32. Search for specific mergers and acquisitions data with the FMP Search Mergers and Acquisitions API. Retrieve detailed information on M&A activity, including acquiring and targeted companies, transaction dates, and links to official SEC filings.

**Endpoint :** `https://financialmodelingprep.com/stable/mergers-acquisitions-search?name=Apple`

*Aucun paramètre*

---

## 33. Retrieve detailed information on company executives with the FMP Company Executives API. This API provides essential data about key executives, including their name, title, compensation, and other demographic details such as gender and year of birth.

**Endpoint :** `https://financialmodelingprep.com/stable/key-executives?symbol=AAPL`

*Aucun paramètre*

---

## 34. Retrieve comprehensive compensation data for company executives with the FMP Executive Compensation API. This API provides detailed information on salaries, stock awards, total compensation, and other relevant financial data, including filing details and links to official documents.

**Endpoint :** `https://financialmodelingprep.com/stable/governance-executive-compensation?symbol=AAPL`

*Aucun paramètre*

---

## 35. Gain access to average executive compensation data across various industries with the FMP Executive Compensation Benchmark API. This API provides essential insights for comparing executive pay by industry, helping you understand compensation trends and benchmarks.

**Endpoint :** `https://financialmodelingprep.com/stable/executive-compensation-benchmark`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Quote` | `Stock Quote API` | `Access real-time stock quotes with the FMP Stock Quote API. Get up-to-the-minute prices, changes, and volume data for individual stocks.` | ✗ |

---

## 36. Access real-time stock quotes with the FMP Stock Quote API. Get up-to-the-minute prices, changes, and volume data for individual stocks.

**Endpoint :** `https://financialmodelingprep.com/stable/quote?symbol=AAPL`

*Aucun paramètre*

---

## 37. Get quick snapshots of real-time stock quotes with the FMP Stock Quote Short API. Access key stock data like current price, volume, and price changes for instant market insights.

**Endpoint :** `https://financialmodelingprep.com/stable/quote-short?symbol=AAPL`

*Aucun paramètre*

---

## 38. Track real-time trading activity occurring after regular market hours with the FMP Aftermarket Trade API. Access key details such as trade prices, sizes, and timestamps for trades executed during the post-market session.

**Endpoint :** `https://financialmodelingprep.com/stable/aftermarket-trade?symbol=AAPL`

*Aucun paramètre*

---

## 39. Access real-time aftermarket quotes for stocks with the FMP Aftermarket Quote API. Track bid and ask prices, volume, and other relevant data outside of regular trading hours.

**Endpoint :** `https://financialmodelingprep.com/stable/aftermarket-quote?symbol=AAPL`

*Aucun paramètre*

---

## 40. Track stock price fluctuations in real-time with the FMP Stock Price Change API. Monitor percentage and value changes over various time periods, including daily, weekly, monthly, and long-term.

**Endpoint :** `https://financialmodelingprep.com/stable/stock-price-change?symbol=AAPL`

*Aucun paramètre*

---

## 41. Retrieve multiple real-time stock quotes in a single request with the FMP Stock Batch Quote API. Access current prices, volume, and detailed data for multiple companies at once, making it easier to track large portfolios or monitor multiple stocks simultaneously.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-quote?symbols=AAPL`

*Aucun paramètre*

---

## 42. Access real-time, short-form quotes for multiple stocks with the FMP Stock Batch Quote Short API. Get a quick snapshot of key stock data such as current price, change, and volume for several companies in one streamlined request.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-quote-short?symbols=AAPL`

*Aucun paramètre*

---

## 43. Retrieve real-time aftermarket trading data for multiple stocks with the FMP Batch Aftermarket Trade API. Track post-market trade prices, volumes, and timestamps across several companies simultaneously.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-aftermarket-trade?symbols=AAPL`

*Aucun paramètre*

---

## 44. Retrieve real-time aftermarket quotes for multiple stocks with the FMP Batch Aftermarket Quote API. Access bid and ask prices, volume, and other relevant data for several companies during post-market trading.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-aftermarket-quote?symbols=AAPL`

*Aucun paramètre*

---

## 45. Retrieve real-time stock quotes for all listed stocks on a specific exchange with the FMP Exchange Stock Quotes API. Track price changes and trading activity across the entire exchange.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-exchange-quote?exchange=NASDAQ`

*Aucun paramètre*

---

## 46. Access real-time quotes for mutual funds with the FMP Mutual Fund Price Quotes API. Track current prices, performance changes, and key data for various mutual funds.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-mutualfund-quotes`

*Aucun paramètre*

---

## 47. Get real-time price quotes for exchange-traded funds (ETFs) with the FMP ETF Price Quotes API. Track current prices, performance changes, and key data for a wide variety of ETFs.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-etf-quotes`

*Aucun paramètre*

---

## 48. Get up-to-the-minute quotes for commodities with the FMP Real-Time Commodities Quotes API. Track the latest prices, changes, and volumes for a wide range of commodities, including oil, gold, and agricultural products.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-commodity-quotes`

*Aucun paramètre*

---

## 49. Access real-time cryptocurrency quotes with the FMP Full Cryptocurrency Quotes API. Track live prices, trading volumes, and price changes for a wide range of digital assets.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-crypto-quotes`

*Aucun paramètre*

---

## 50. Retrieve real-time quotes for multiple forex currency pairs with the FMP Batch Forex Quote API. Get real-time price changes and updates for a variety of forex pairs in a single request.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-forex-quotes`

*Aucun paramètre*

---

## 51. Track real-time movements of major stock market indexes with the FMP Stock Market Index Quotes API. Access live quotes for global indexes and monitor changes in their performance.

**Endpoint :** `https://financialmodelingprep.com/stable/batch-index-quotes`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Statements` | `Income Statement API` | `Access detailed income statement data for publicly traded companies with the Income Statements API. Track profitability, compare competitors, and identify business trends with up-to-date financial data.` | ✗ |

---

## 52. Access detailed income statement data for publicly traded companies with the Income Statements API. Track profitability, compare competitors, and identify business trends with up-to-date financial data.

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement?symbol=AAPL`

*Aucun paramètre*

---

## 53. Access detailed balance sheet statements for publicly traded companies with the Balance Sheet Data API. Analyze assets, liabilities, and shareholder equity to gain insights into a company's financial health.

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement?symbol=AAPL`

*Aucun paramètre*

---

## 54. Gain insights into a company's cash flow activities with the Cash Flow Statements API. Analyze cash generated and used from operations, investments, and financing activities to evaluate the financial health and sustainability of a business.

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement?symbol=AAPL`

*Aucun paramètre*

---

## 55. Latest Financial Statements API

**Endpoint :** `https://financialmodelingprep.com/stable/latest-financial-statements?page=0&limit=250`

*Aucun paramètre*

---

## 56. Income Statements TTM API

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement-ttm?symbol=AAPL`

*Aucun paramètre*

---

## 57. Balance Sheet Statements TTM API

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement-ttm?symbol=AAPL`

*Aucun paramètre*

---

## 58. Cashflow Statements TTM API

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement-ttm?symbol=AAPL`

*Aucun paramètre*

---

## 59. Access essential financial metrics for a company with the FMP Financial Key Metrics API. Evaluate revenue, net income, P/E ratio, and more to assess performance and compare it to competitors.

**Endpoint :** `https://financialmodelingprep.com/stable/key-metrics?symbol=AAPL`

*Aucun paramètre*

---

## 60. Analyze a company's financial performance using the Financial Ratios API. This API provides detailed profitability, liquidity, and efficiency ratios, enabling users to assess a company's operational and financial health across various metrics.

**Endpoint :** `https://financialmodelingprep.com/stable/ratios?symbol=AAPL`

*Aucun paramètre*

---

## 61. Retrieve a comprehensive set of trailing twelve-month (TTM) key performance metrics with the TTM Key Metrics API. Access data related to a company's profitability, capital efficiency, and liquidity, allowing for detailed analysis of its financial health over the past year.

**Endpoint :** `https://financialmodelingprep.com/stable/key-metrics-ttm?symbol=AAPL`

*Aucun paramètre*

---

## 62. Gain access to trailing twelve-month (TTM) financial ratios with the TTM Ratios API. This API provides key performance metrics over the past year, including profitability, liquidity, and efficiency ratios.

**Endpoint :** `https://financialmodelingprep.com/stable/ratios-ttm?symbol=AAPL`

*Aucun paramètre*

---

## 63. Assess a company's financial strength using the Financial Health Scores API. This API provides key metrics such as the Altman Z-Score and Piotroski Score, giving users insights into a company’s overall financial health and stability.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-scores?symbol=AAPL`

*Aucun paramètre*

---

## 64. Retrieve a company's owner earnings with the Owner Earnings API, which provides a more accurate representation of cash available to shareholders by adjusting net income. This metric is crucial for evaluating a company’s profitability from the perspective of investors.

**Endpoint :** `https://financialmodelingprep.com/stable/owner-earnings?symbol=AAPL`

*Aucun paramètre*

---

## 65. Access a company's enterprise value using the Enterprise Values API. This metric offers a comprehensive view of a company's total market value by combining both its equity (market capitalization) and debt, providing a better understanding of its worth.

**Endpoint :** `https://financialmodelingprep.com/stable/enterprise-values?symbol=AAPL`

*Aucun paramètre*

---

## 66. Track key financial growth metrics with the Income Statement Growth API. Analyze how revenue, profits, and expenses have evolved over time, offering insights into a company’s financial health and operational efficiency.

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement-growth?symbol=AAPL`

*Aucun paramètre*

---

## 67. Analyze the growth of key balance sheet items over time with the Balance Sheet Statement Growth API. Track changes in assets, liabilities, and equity to understand the financial evolution of a company.

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement-growth?symbol=AAPL`

*Aucun paramètre*

---

## 68. Measure the growth rate of a company’s cash flow with the FMP Cashflow Statement Growth API. Determine how quickly a company’s cash flow is increasing or decreasing over time.

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement-growth?symbol=AAPL`

*Aucun paramètre*

---

## 69. Analyze the growth of key financial statement items across income, balance sheet, and cash flow statements with the Financial Statement Growth API. Track changes over time to understand trends in financial performance.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-growth?symbol=AAPL`

*Aucun paramètre*

---

## 70. Financial Reports Dates API

**Endpoint :** `https://financialmodelingprep.com/stable/financial-reports-dates?symbol=AAPL`

*Aucun paramètre*

---

## 71. Access comprehensive annual reports with the FMP Annual Reports on Form 10-K API. Obtain detailed information about a company’s financial performance, business operations, and risk factors as reported to the SEC.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-reports-json?symbol=AAPL&year=2022&period=FY`

*Aucun paramètre*

---

## 72. Download detailed 10-K reports in XLSX format with the Financial Reports Form 10-K XLSX API. Effortlessly access and analyze annual financial data for companies in a spreadsheet-friendly format.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-reports-xlsx?symbol=AAPL&year=2022&period=FY`

*Aucun paramètre*

---

## 73. Access detailed revenue breakdowns by product line with the Revenue Product Segmentation API. Understand which products drive a company's earnings and get insights into the performance of individual product segments.

**Endpoint :** `https://financialmodelingprep.com/stable/revenue-product-segmentation?symbol=AAPL`

*Aucun paramètre*

---

## 74. Access detailed revenue breakdowns by geographic region with the Revenue Geographic Segments API. Analyze how different regions contribute to a company’s total revenue and identify key markets for growth.

**Endpoint :** `https://financialmodelingprep.com/stable/revenue-geographic-segmentation?symbol=AAPL`

*Aucun paramètre*

---

## 75. Retrieve income statements as they were reported by the company with the As Reported Income Statements API. Access raw financial data directly from official company filings, including revenue, expenses, and net income.

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement-as-reported?symbol=AAPL`

*Aucun paramètre*

---

## 76. Access balance sheets as reported by the company with the As Reported Balance Statements API. View detailed financial data on assets, liabilities, and equity directly from official filings.

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement-as-reported?symbol=AAPL`

*Aucun paramètre*

---

## 77. View cash flow statements as reported by the company with the As Reported Cash Flow Statements API. Analyze a company's cash flows related to operations, investments, and financing directly from official reports.

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement-as-reported?symbol=AAPL`

*Aucun paramètre*

---

## 78. Retrieve comprehensive financial statements as reported by companies with FMP As Reported Financial Statements API. Access complete data across income, balance sheet, and cash flow statements in their original form for detailed analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/financial-statement-full-as-reported?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Charts` | `Stock Chart Light API` | `Access simplified stock chart data using the FMP Basic Stock Chart API. This API provides essential charting information, including date, price, and trading volume, making it ideal for tracking stock performance with minimal data and creating basic price and volume charts.` | ✗ |

---

## 79. Access simplified stock chart data using the FMP Basic Stock Chart API. This API provides essential charting information, including date, price, and trading volume, making it ideal for tracking stock performance with minimal data and creating basic price and volume charts.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=AAPL`

*Aucun paramètre*

---

## 80. Access full price and volume data for any stock symbol using the FMP Comprehensive Stock Price and Volume Data API. Get detailed insights, including open, high, low, close prices, trading volume, price changes, percentage changes, and volume-weighted average price (VWAP).

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=AAPL`

*Aucun paramètre*

---

## 81. Access stock price and volume data without adjustments for stock splits with the FMP Unadjusted Stock Price Chart API. Get accurate insights into stock performance, including open, high, low, and close prices, along with trading volume, without split-related changes.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/non-split-adjusted?symbol=AAPL`

*Aucun paramètre*

---

## 82. Analyze stock performance with dividend adjustments using the FMP Dividend-Adjusted Price Chart API. Access end-of-day price and volume data that accounts for dividend payouts, offering a more comprehensive view of stock trends over time.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/dividend-adjusted?symbol=AAPL`

*Aucun paramètre*

---

## 83. Access precise intraday stock price and volume data with the FMP 1-Minute Interval Stock Chart API. Retrieve real-time or historical stock data in 1-minute intervals, including key information such as open, high, low, and close prices, and trading volume for each minute.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1min?symbol=AAPL`

*Aucun paramètre*

---

## 84. Access stock price and volume data with the FMP 5-Minute Interval Stock Chart API. Retrieve detailed stock data in 5-minute intervals, including open, high, low, and close prices, along with trading volume for each 5-minute period. This API is perfect for short-term trading analysis and building intraday charts.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/5min?symbol=AAPL`

*Aucun paramètre*

---

## 85. Access stock price and volume data with the FMP 15-Minute Interval Stock Chart API. Retrieve detailed stock data in 15-minute intervals, including open, high, low, close prices, and trading volume. This API is ideal for creating intraday charts and analyzing medium-term price trends during the trading day.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/15min?symbol=AAPL`

*Aucun paramètre*

---

## 86. Access stock price and volume data with the FMP 30-Minute Interval Stock Chart API. Retrieve essential stock data in 30-minute intervals, including open, high, low, close prices, and trading volume. This API is perfect for creating intraday charts and tracking medium-term price movements for more strategic trading decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/30min?symbol=AAPL`

*Aucun paramètre*

---

## 87. Track stock price movements over hourly intervals with the FMP 1-Hour Interval Stock Chart API. Access essential stock price and volume data, including open, high, low, and close prices for each hour, to analyze broader intraday trends with precision.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=AAPL`

*Aucun paramètre*

---

## 88. Analyze stock price movements over extended intraday periods with the FMP 4-Hour Interval Stock Chart API. Access key stock price and volume data in 4-hour intervals, perfect for tracking longer intraday trends and understanding broader market movements.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/4hour?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Economics` | `Treasury Rates API` | `Access real-time and historical Treasury rates for all maturities with the FMP Treasury Rates API. Track key benchmarks for interest rates across the economy.` | ✗ |

---

## 89. Access real-time and historical Treasury rates for all maturities with the FMP Treasury Rates API. Track key benchmarks for interest rates across the economy.

**Endpoint :** `https://financialmodelingprep.com/stable/treasury-rates`

*Aucun paramètre*

---

## 90. Access real-time and historical economic data for key indicators like GDP, unemployment, and inflation with the FMP Economic Indicators API. Use this data to measure economic performance and identify growth trends.

**Endpoint :** `https://financialmodelingprep.com/stable/economic-indicators?name=GDP`

*Aucun paramètre*

---

## 91. Stay informed with the FMP Economic Data Releases Calendar API. Access a comprehensive calendar of upcoming economic data releases to prepare for market impacts and make informed investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/economic-calendar`

*Aucun paramètre*

---

## 92. Access the market risk premium for specific dates with the FMP Market Risk Premium API. Use this key financial metric to assess the additional return expected from investing in the stock market over a risk-free investment.

**Endpoint :** `https://financialmodelingprep.com/stable/market-risk-premium`

*Aucun paramètre*

---

## 93. Stay informed about upcoming dividend payments with the FMP Dividends Company API. This API provides essential dividend data for individual stock symbols, including record dates, payment dates, declaration dates, and more.

**Endpoint :** `https://financialmodelingprep.com/stable/dividends?symbol=AAPL`

*Aucun paramètre*

---

## 94. Stay informed on upcoming dividend events with the Dividend Events Calendar API. Access a comprehensive schedule of dividend-related dates for all stocks, including record dates, payment dates, declaration dates, and dividend yields.

**Endpoint :** `https://financialmodelingprep.com/stable/dividends-calendar`

*Aucun paramètre*

---

## 95. Retrieve in-depth earnings information with the FMP Earnings Report API. Gain access to key financial data for a specific stock symbol, including earnings report dates, EPS estimates, and revenue projections to help you stay on top of company performance.

**Endpoint :** `https://financialmodelingprep.com/stable/earnings?symbol=AAPL`

*Aucun paramètre*

---

## 96. Stay informed on upcoming and past earnings announcements with the FMP Earnings Calendar API. Access key data, including announcement dates, estimated earnings per share (EPS), and actual EPS for publicly traded companies.

**Endpoint :** `https://financialmodelingprep.com/stable/earnings-calendar`

*Aucun paramètre*

---

## 97. Access a comprehensive list of all upcoming initial public offerings (IPOs) with the FMP IPO Calendar API. Stay up to date on the latest companies entering the public market, with essential details on IPO dates, company names, expected pricing, and exchange listings.

**Endpoint :** `https://financialmodelingprep.com/stable/ipos-calendar`

*Aucun paramètre*

---

## 98. Access a comprehensive list of disclosure filings for upcoming initial public offerings (IPOs) with the FMP IPO Disclosures API. Stay updated on regulatory filings, including filing dates, effectiveness dates, CIK numbers, and form types, with direct links to official SEC documents.

**Endpoint :** `https://financialmodelingprep.com/stable/ipos-disclosure`

*Aucun paramètre*

---

## 99. Access comprehensive information on IPO prospectuses with the FMP IPO Prospectus API. Get key financial details, such as public offering prices, discounts, commissions, proceeds before expenses, and more. This API also provides links to official SEC prospectuses, helping investors stay informed on companies entering the public market.

**Endpoint :** `https://financialmodelingprep.com/stable/ipos-prospectus`

*Aucun paramètre*

---

## 100. Access detailed information on stock splits for a specific company using the FMP Stock Split Details API. This API provides essential data, including the split date and the split ratio, helping users understand changes in a company's share structure after a stock split.

**Endpoint :** `https://financialmodelingprep.com/stable/splits?symbol=AAPL`

*Aucun paramètre*

---

## 101. Stay informed about upcoming stock splits with the FMP Stock Splits Calendar API. This API provides essential data on upcoming stock splits across multiple companies, including the split date and ratio, helping you track changes in share structures before they occur.

**Endpoint :** `https://financialmodelingprep.com/stable/splits-calendar`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Earnings Transcript` | `Latest Earning Transcripts API` | `Access available earnings transcripts for companies with the FMP Latest Earning Transcripts API. Retrieve a list of companies with earnings transcripts, along with the total number of transcripts available for each company.` | ✗ |

---

## 102. Access available earnings transcripts for companies with the FMP Latest Earning Transcripts API. Retrieve a list of companies with earnings transcripts, along with the total number of transcripts available for each company.

**Endpoint :** `https://financialmodelingprep.com/stable/earning-call-transcript-latest`

*Aucun paramètre*

---

## 103. Access the full transcript of a company’s earnings call with the FMP Earnings Transcript API. Stay informed about a company’s financial performance, future plans, and overall strategy by analyzing management's communication.

**Endpoint :** `https://financialmodelingprep.com/stable/earning-call-transcript?symbol=AAPL&year=2020&quarter=3`

*Aucun paramètre*

---

## 104. Access earnings call transcript dates for specific companies with the FMP Transcripts Dates By Symbol API. Get a comprehensive overview of earnings call schedules based on fiscal year and quarter.

**Endpoint :** `https://financialmodelingprep.com/stable/earning-call-transcript-dates?symbol=AAPL`

*Aucun paramètre*

---

## 105. Access the latest articles from Financial Modeling Prep with the FMP Articles API. Get comprehensive updates including headlines, snippets, and publication URLs.

**Endpoint :** `https://financialmodelingprep.com/stable/fmp-articles?page=0&limit=20`

*Aucun paramètre*

---

## 106. Access the latest general news articles from a variety of sources with the FMP General News API. Obtain headlines, snippets, and publication URLs for comprehensive news coverage.

**Endpoint :** `https://financialmodelingprep.com/stable/news/general-latest?page=0&limit=20`

*Aucun paramètre*

---

## 107. Access official company press releases with the FMP Press Releases API. Get real-time updates on corporate announcements, earnings reports, mergers, and more.

**Endpoint :** `https://financialmodelingprep.com/stable/news/press-releases-latest?page=0&limit=20`

*Aucun paramètre*

---

## 108. Stay informed with the latest stock market news using the FMP Stock News Feed API. Access headlines, snippets, publication URLs, and ticker symbols for the most recent articles from a variety of sources.

**Endpoint :** `https://financialmodelingprep.com/stable/news/stock-latest?page=0&limit=20`

*Aucun paramètre*

---

## 109. Stay informed with the latest cryptocurrency news using the FMP Crypto News API. Access a curated list of articles from various sources, including headlines, snippets, and publication URLs.

**Endpoint :** `https://financialmodelingprep.com/stable/news/crypto-latest?page=0&limit=20`

*Aucun paramètre*

---

## 110. Stay updated with the latest forex news articles from various sources using the FMP Forex News API. Access headlines, snippets, and publication URLs for comprehensive market insights.

**Endpoint :** `https://financialmodelingprep.com/stable/news/forex-latest?page=0&limit=20`

*Aucun paramètre*

---

## 111. Search for company press releases with the FMP Search Press Releases API. Find specific corporate announcements and updates by entering a stock symbol or company name.

**Endpoint :** `https://financialmodelingprep.com/stable/news/press-releases?symbols=AAPL`

*Aucun paramètre*

---

## 112. Search for stock-related news using the FMP Search Stock News API. Find specific stock news by entering a ticker symbol or company name to track the latest developments.

**Endpoint :** `https://financialmodelingprep.com/stable/news/stock?symbols=AAPL`

*Aucun paramètre*

---

## 113. Search for cryptocurrency news using the FMP Search Crypto News API. Retrieve news related to specific coins or tokens by entering their name or symbol.

**Endpoint :** `https://financialmodelingprep.com/stable/news/crypto?symbols=BTCUSD`

*Aucun paramètre*

---

## 114. Search for foreign exchange news using the FMP Search Forex News API. Find targeted news on specific currency pairs by entering their symbols for focused updates.

**Endpoint :** `https://financialmodelingprep.com/stable/news/forex?symbols=EURUSD`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Form 13F` | `Institutional Ownership Filings API` | `Stay up to date with the most recent SEC filings related to institutional ownership using the Institutional Ownership Filings API. This tool allows you to track the latest reports and disclosures from institutional investors, giving you a real-time view of major holdings and regulatory submissions.` | ✗ |

---

## 115. Stay up to date with the most recent SEC filings related to institutional ownership using the Institutional Ownership Filings API. This tool allows you to track the latest reports and disclosures from institutional investors, giving you a real-time view of major holdings and regulatory submissions.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/latest?page=0&limit=100`

*Aucun paramètre*

---

## 116. The SEC Filings Extract API allows users to extract detailed data directly from official SEC filings. This API provides access to key information such as company shares, security details, and filing links, making it easier to analyze corporate disclosures.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/extract?cik=0001388838&year=2023&quarter=3`

*Aucun paramètre*

---

## 117. The Form 13F Filings Dates API allows you to retrieve dates associated with Form 13F filings by institutional investors. This is crucial for tracking stock holdings of institutional investors at specific points in time, providing valuable insights into their investment strategies.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/dates?cik=0001067983`

*Aucun paramètre*

---

## 118. The Filings Extract With Analytics By Holder API provides an analytical breakdown of institutional filings. This API offers insight into stock movements, strategies, and portfolio changes by major institutional holders, helping you understand their investment behavior and track significant changes in stock ownership.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/extract-analytics/holder?symbol=AAPL&year=2023&quarter=3&page=0&limit=10`

*Aucun paramètre*

---

## 119. The Holder Performance Summary API provides insights into the performance of institutional investors based on their stock holdings. This data helps track how well institutional holders are performing, their portfolio changes, and how their performance compares to benchmarks like the S&P 500.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/holder-performance-summary?cik=0001067983&page=0`

*Aucun paramètre*

---

## 120. The Holders Industry Breakdown API provides an overview of the sectors and industries that institutional holders are investing in. This API helps analyze how institutional investors distribute their holdings across different industries and track changes in their investment strategies over time.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/holder-industry-breakdown?cik=0001067983&year=2023&quarter=3`

*Aucun paramètre*

---

## 121. The Positions Summary API provides a comprehensive snapshot of institutional holdings for a specific stock symbol. It tracks key metrics like the number of investors holding the stock, changes in the number of shares, total investment value, and ownership percentages over time.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/symbol-positions-summary?symbol=AAPL&year=2023&quarter=3`

*Aucun paramètre*

---

## 122. The Industry Performance Summary API provides an overview of how various industries are performing financially. By analyzing the value of industries over a specific period, this API helps investors and analysts understand the health of entire sectors and make informed decisions about sector-based investments.

**Endpoint :** `https://financialmodelingprep.com/stable/institutional-ownership/industry-summary?year=2023&quarter=3`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Analyst` | `Financial Estimates API` | `Retrieve analyst financial estimates for stock symbols with the FMP Financial Estimates API. Access projected figures like revenue, earnings per share (EPS), and other key financial metrics as forecasted by industry analysts to inform your investment decisions.` | ✗ |

---

## 123. Retrieve analyst financial estimates for stock symbols with the FMP Financial Estimates API. Access projected figures like revenue, earnings per share (EPS), and other key financial metrics as forecasted by industry analysts to inform your investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/analyst-estimates?symbol=AAPL&period=annual&page=0&limit=10`

*Aucun paramètre*

---

## 124. Quickly assess the financial health and performance of companies with the FMP Ratings Snapshot API. This API provides a comprehensive snapshot of financial ratings for stock symbols in our database, based on various key financial ratios.

**Endpoint :** `https://financialmodelingprep.com/stable/ratings-snapshot?symbol=AAPL`

*Aucun paramètre*

---

## 125. Track changes in financial performance over time with the FMP Historical Ratings API. This API provides access to historical financial ratings for stock symbols in our database, allowing users to view ratings and key financial metric scores for specific dates.

**Endpoint :** `https://financialmodelingprep.com/stable/ratings-historical?symbol=AAPL`

*Aucun paramètre*

---

## 126. Gain insights into analysts' expectations for stock prices with the FMP Price Target Summary API. This API provides access to average price targets from analysts across various timeframes, helping investors assess future stock performance based on expert opinions.

**Endpoint :** `https://financialmodelingprep.com/stable/price-target-summary?symbol=AAPL`

*Aucun paramètre*

---

## 127. Access analysts' consensus price targets with the FMP Price Target Consensus API. This API provides high, low, median, and consensus price targets for stocks, offering investors a comprehensive view of market expectations for future stock prices.

**Endpoint :** `https://financialmodelingprep.com/stable/price-target-consensus?symbol=AAPL`

*Aucun paramètre*

---

## 128. Access the latest stock grades from top analysts and financial institutions with the FMP Grades API. Track grading actions, such as upgrades, downgrades, or maintained ratings, for specific stock symbols, providing valuable insight into how experts evaluate companies over time.

**Endpoint :** `https://financialmodelingprep.com/stable/grades?symbol=AAPL`

*Aucun paramètre*

---

## 129. Access a comprehensive record of analyst grades with the FMP Historical Grades API. This tool allows you to track historical changes in analyst ratings for specific stock symbol

**Endpoint :** `https://financialmodelingprep.com/stable/grades-historical?symbol=AAPL`

*Aucun paramètre*

---

## 130. Quickly access an overall view of analyst ratings with the FMP Grades Summary API. This API provides a consolidated summary of market sentiment for individual stock symbols, including the total number of strong buy, buy, hold, sell, and strong sell ratings. Understand the overall consensus on a stock’s outlook with just a few data points.

**Endpoint :** `https://financialmodelingprep.com/stable/grades-consensus?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Market Performance` | `Market Sector Performance Snapshot API` | `Get a snapshot of sector performance using the Market Sector Performance Snapshot API. Analyze how different industries are performing in the market based on average changes across sectors.` | ✗ |

---

## 131. Get a snapshot of sector performance using the Market Sector Performance Snapshot API. Analyze how different industries are performing in the market based on average changes across sectors.

**Endpoint :** `https://financialmodelingprep.com/stable/sector-performance-snapshot?date=2024-02-01`

*Aucun paramètre*

---

## 132. Access detailed performance data by industry using the Industry Performance Snapshot API. Analyze trends, movements, and daily performance metrics for specific industries across various stock exchanges.

**Endpoint :** `https://financialmodelingprep.com/stable/industry-performance-snapshot?date=2024-02-01`

*Aucun paramètre*

---

## 133. Access historical sector performance data using the Historical Market Sector Performance API. Review how different sectors have performed over time across various stock exchanges.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-sector-performance?sector=Energy`

*Aucun paramètre*

---

## 134. Access historical performance data for industries using the Historical Industry Performance API. Track long-term trends and analyze how different industries have evolved over time across various stock exchanges.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-industry-performance?industry=Biotechnology`

*Aucun paramètre*

---

## 135. Retrieve the price-to-earnings (P/E) ratios for various sectors using the Sector P/E Snapshot API. Compare valuation levels across sectors to better understand market valuations.

**Endpoint :** `https://financialmodelingprep.com/stable/sector-pe-snapshot?date=2024-02-01`

*Aucun paramètre*

---

## 136. View price-to-earnings (P/E) ratios for different industries using the Industry P/E Snapshot API. Analyze valuation levels across various industries to understand how each is priced relative to its earnings.

**Endpoint :** `https://financialmodelingprep.com/stable/industry-pe-snapshot?date=2024-02-01`

*Aucun paramètre*

---

## 137. Access historical price-to-earnings (P/E) ratios for various sectors using the Historical Sector P/E API. Analyze how sector valuations have evolved over time to understand long-term trends and market shifts.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-sector-pe?sector=Energy`

*Aucun paramètre*

---

## 138. Access historical price-to-earnings (P/E) ratios by industry using the Historical Industry P/E API. Track valuation trends across various industries to understand how market sentiment and valuations have evolved over time.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-industry-pe?industry=Biotechnology`

*Aucun paramètre*

---

## 139. Track the stocks with the largest price increases using the Top Stock Gainers API. Identify the companies that are leading the market with significant price surges, offering potential growth opportunities.

**Endpoint :** `https://financialmodelingprep.com/stable/biggest-gainers`

*Aucun paramètre*

---

## 140. Access data on the stocks with the largest price drops using the Biggest Stock Losers API. Identify companies experiencing significant declines and track the stocks that are falling the fastest in the market.

**Endpoint :** `https://financialmodelingprep.com/stable/biggest-losers`

*Aucun paramètre*

---

## 141. View the most actively traded stocks using the Top Traded Stocks API. Identify the companies experiencing the highest trading volumes in the market and track where the most trading activity is happening.

**Endpoint :** `https://financialmodelingprep.com/stable/most-actives`

*Aucun paramètre*

---

## 142. Simple Moving Average API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/sma?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 143. Exponential Moving Average API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/ema?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 144. Weighted Moving Average API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/wma?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 145. Double Exponential Moving Average API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/dema?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 146. Triple Exponential Moving Average API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/tema?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 147. Relative Strength Index API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/rsi?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 148. Standard Deviation API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/standarddeviation?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 149. Williams API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/williams?symbol=AAPL&periodLength=10&timeframe=1day`

*Aucun paramètre*

---

## 150. Average Directional Index API

**Endpoint :** `https://financialmodelingprep.com/stable/technical-indicators/adx?symbol=AAPL&periodLength=10&timeframe=1day`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Etf And Mutual Funds` | `ETF & Fund Holdings API` | `Get a detailed breakdown of the assets held within ETFs and mutual funds using the FMP ETF & Fund Holdings API. Access real-time data on the specific securities and their weights in the portfolio, providing insights into asset composition and fund strategies.` | ✗ |

---

## 151. Get a detailed breakdown of the assets held within ETFs and mutual funds using the FMP ETF & Fund Holdings API. Access real-time data on the specific securities and their weights in the portfolio, providing insights into asset composition and fund strategies.

**Endpoint :** `https://financialmodelingprep.com/stable/etf/holdings?symbol=SPY`

*Aucun paramètre*

---

## 152. Access comprehensive data on ETFs and mutual funds with the FMP ETF & Mutual Fund Information API. Retrieve essential details such as ticker symbol, fund name, expense ratio, assets under management, and more.

**Endpoint :** `https://financialmodelingprep.com/stable/etf/info?symbol=SPY`

*Aucun paramètre*

---

## 153. Gain insight into how ETFs and mutual funds distribute assets across different countries with the FMP ETF & Fund Country Allocation API. This tool provides detailed information on the percentage of assets allocated to various regions, helping you make informed investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/etf/country-weightings?symbol=SPY`

*Aucun paramètre*

---

## 154. Discover which ETFs hold specific stocks with the FMP ETF Asset Exposure API. Access detailed information on market value, share numbers, and weight percentages for assets within ETFs.

**Endpoint :** `https://financialmodelingprep.com/stable/etf/asset-exposure?symbol=AAPL`

*Aucun paramètre*

---

## 155. The FMP ETF Sector Weighting API provides a breakdown of the percentage of an ETF's assets that are invested in each sector. For example, an investor may want to invest in an ETF that has a high exposure to the technology sector if they believe that the technology sector is poised for growth.

**Endpoint :** `https://financialmodelingprep.com/stable/etf/sector-weightings?symbol=SPY`

*Aucun paramètre*

---

## 156. Access the latest disclosures from mutual funds and ETFs with the FMP Mutual Fund & ETF Disclosure API. This API provides updates on filings, changes in holdings, and other critical disclosure data for mutual funds and ETFs.

**Endpoint :** `https://financialmodelingprep.com/stable/funds/disclosure-holders-latest?symbol=AAPL`

*Aucun paramètre*

---

## 157. Access comprehensive disclosure data for mutual funds with the FMP Mutual Fund Disclosures API. Analyze recent filings, balance sheets, and financial reports to gain insights into mutual fund portfolios.

**Endpoint :** `https://financialmodelingprep.com/stable/funds/disclosure?symbol=VWO&year=2023&quarter=4`

*Aucun paramètre*

---

## 158. Easily search for mutual fund and ETF disclosures by name using the Mutual Fund & ETF Disclosure Name Search API. This API allows you to find specific reports and filings based on the fund or ETF name, providing essential details like CIK number, entity information, and reporting file number.

**Endpoint :** `https://financialmodelingprep.com/stable/funds/disclosure-holders-search?name=Federated Hermes Government Income Securities, Inc.`

*Aucun paramètre*

---

## 159. Retrieve detailed disclosures for mutual funds and ETFs based on filing dates with the FMP Fund & ETF Disclosures by Date API. Stay current with the latest filings and track regulatory updates effectively.

**Endpoint :** `https://financialmodelingprep.com/stable/funds/disclosure-dates?symbol=VWO`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Sec Filings` | `Latest 8-K SEC Filings API` | `Stay up-to-date with the most recent 8-K filings from publicly traded companies using the FMP Latest 8-K SEC Filings API. Get real-time access to significant company events such as mergers, acquisitions, leadership changes, and other material events that may impact the market.` | ✗ |

---

## 160. Stay up-to-date with the most recent 8-K filings from publicly traded companies using the FMP Latest 8-K SEC Filings API. Get real-time access to significant company events such as mergers, acquisitions, leadership changes, and other material events that may impact the market.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-8k?from=2024-01-01&to=2024-03-01&page=0&limit=100`

*Aucun paramètre*

---

## 161. Stay updated with the most recent SEC filings from publicly traded companies using the FMP Latest SEC Filings API. Access essential regulatory documents, including financial statements, annual reports, 8-K, 10-K, and 10-Q forms.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-financials?from=2024-01-01&to=2024-03-01&page=0&limit=100`

*Aucun paramètre*

---

## 162. Search for specific SEC filings by form type with the FMP SEC Filings By Form Type API. Retrieve filings such as 10-K, 10-Q, 8-K, and others, filtered by the exact type of document you're looking for.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-search/form-type?formType=8-K&from=2024-01-01&to=2024-03-01&page=0&limit=100`

*Aucun paramètre*

---

## 163. Search and retrieve SEC filings by company symbol using the FMP SEC Filings By Symbol API. Gain direct access to regulatory filings such as 8-K, 10-K, and 10-Q reports for publicly traded companies.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-search/symbol?symbol=AAPL&from=2024-01-01&to=2024-03-01&page=0&limit=100`

*Aucun paramètre*

---

## 164. Search for SEC filings using the FMP SEC Filings By CIK API. Access detailed regulatory filings by Central Index Key (CIK) number, enabling you to track all filings related to a specific company or entity.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-search/cik?cik=0000320193&from=2024-01-01&to=2024-03-01&page=0&limit=100`

*Aucun paramètre*

---

## 165. Search for SEC filings by company or entity name using the FMP SEC Filings By Name API. Quickly retrieve official filings for any organization based on its name.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-company-search/name?company=Berkshire`

*Aucun paramètre*

---

## 166. Find company information and regulatory filings using a stock symbol with the FMP SEC Filings Company Search By Symbol API. Quickly access essential company details based on stock ticker symbols.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-company-search/symbol?symbol=AAPL`

*Aucun paramètre*

---

## 167. Easily find company information using a CIK (Central Index Key) with the FMP SEC Filings Company Search By CIK API. Access essential company details and filings linked to a specific CIK number.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-filings-company-search/cik?cik=0000320193`

*Aucun paramètre*

---

## 168. Retrieve detailed company profiles, including business descriptions, executive details, contact information, and financial data with the FMP SEC Company Full Profile API.

**Endpoint :** `https://financialmodelingprep.com/stable/sec-profile?symbol=AAPL`

*Aucun paramètre*

---

## 169. Retrieve a comprehensive list of industry classifications, including Standard Industrial Classification (SIC) codes and industry titles with the FMP Industry Classification List API.

**Endpoint :** `https://financialmodelingprep.com/stable/standard-industrial-classification-list`

*Aucun paramètre*

---

## 170. Search and retrieve industry classification details for companies, including SIC codes, industry titles, and business information, with the FMP Industry Classification Search API.

**Endpoint :** `https://financialmodelingprep.com/stable/industry-classification-search`

*Aucun paramètre*

---

## 171. Access comprehensive industry classification data for companies across all sectors with the FMP All Industry Classification API. Retrieve key details such as SIC codes, industry titles, and business contact information.

**Endpoint :** `https://financialmodelingprep.com/stable/all-industry-classification`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Insider Trades` | `Latest Insider Trading API` | `Access the latest insider trading activity using the Latest Insider Trading API. Track which company insiders are buying or selling stocks and analyze their transactions.` | ✗ |

---

## 172. Access the latest insider trading activity using the Latest Insider Trading API. Track which company insiders are buying or selling stocks and analyze their transactions.

**Endpoint :** `https://financialmodelingprep.com/stable/insider-trading/latest?page=0&limit=100`

*Aucun paramètre*

---

## 173. Search insider trading activity by company or symbol using the Search Insider Trades API. Find specific trades made by corporate insiders, including executives and directors.

**Endpoint :** `https://financialmodelingprep.com/stable/insider-trading/search?page=0&limit=100`

*Aucun paramètre*

---

## 174. Search for insider trading activity by reporting name using the Search Insider Trades by Reporting Name API. Track trading activities of specific individuals or groups involved in corporate insider transactions.

**Endpoint :** `https://financialmodelingprep.com/stable/insider-trading/reporting-name?name=Zuckerberg`

*Aucun paramètre*

---

## 175. Access a comprehensive list of insider transaction types with the All Insider Transaction Types API. This API provides details on various transaction actions, including purchases, sales, and other corporate actions involving insider trading.

**Endpoint :** `https://financialmodelingprep.com/stable/insider-trading-transaction-type`

*Aucun paramètre*

---

## 176. Analyze insider trading activity with the Insider Trade Statistics API. This API provides key statistics on insider transactions, including total purchases, sales, and trends for specific companies or stock symbols.

**Endpoint :** `https://financialmodelingprep.com/stable/insider-trading/statistics?symbol=AAPL`

*Aucun paramètre*

---

## 177. Track changes in stock ownership during acquisitions using the Acquisition Ownership API. This API provides detailed information on how mergers, takeovers, or beneficial ownership changes impact the stock ownership structure of a company.

**Endpoint :** `https://financialmodelingprep.com/stable/acquisition-of-beneficial-ownership?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Indexes` | `Stock Market Indexes List API` | `Retrieve a comprehensive list of stock market indexes across global exchanges using the FMP Stock Market Indexes List API. This API provides essential information such as the symbol, name, exchange, and currency for each index, helping analysts and investors keep track of various market benchmarks.` | ✗ |

---

## 178. Retrieve a comprehensive list of stock market indexes across global exchanges using the FMP Stock Market Indexes List API. This API provides essential information such as the symbol, name, exchange, and currency for each index, helping analysts and investors keep track of various market benchmarks.

**Endpoint :** `https://financialmodelingprep.com/stable/index-list`

*Aucun paramètre*

---

## 179. Access real-time stock index quotes with the Stock Index Quote API. Stay updated with the latest price changes, daily highs and lows, volume, and other key metrics for major stock indices around the world.

**Endpoint :** `https://financialmodelingprep.com/stable/quote?symbol=^GSPC`

*Aucun paramètre*

---

## 180. Access concise stock index quotes with the Stock Index Short Quote API. This API provides a snapshot of the current price, change, and volume for stock indexes, making it ideal for users who need a quick overview of market movements.

**Endpoint :** `https://financialmodelingprep.com/stable/quote-short?symbol=^GSPC`

*Aucun paramètre*

---

## 181. Retrieve end-of-day historical prices for stock indexes using the Historical Price Data API. This API provides essential data such as date, price, and volume, enabling detailed analysis of price movements over time.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=^GSPC`

*Aucun paramètre*

---

## 182. Access full historical end-of-day prices for stock indexes using the Detailed Historical Price Data API. This API provides comprehensive information, including open, high, low, close prices, volume, and additional metrics for detailed financial analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=^GSPC`

*Aucun paramètre*

---

## 183. Retrieve 1-minute interval intraday data for stock indexes using the Intraday 1-Minute Price Data API. This API provides granular price information, helping users track short-term price movements and trading volume within each minute.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1min?symbol=^GSPC`

*Aucun paramètre*

---

## 184. Retrieve 5-minute interval intraday price data for stock indexes using the Intraday 5-Minute Price Data API. This API provides crucial insights into price movements and trading volume within 5-minute windows, ideal for traders who require short-term data.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/5min?symbol=^GSPC`

*Aucun paramètre*

---

## 185. Access 1-hour interval intraday data for stock indexes using the Intraday 1-Hour Price Data API. This API provides detailed price movements and volume within hourly intervals, making it ideal for tracking medium-term market trends during the trading day.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=^GSPC`

*Aucun paramètre*

---

## 186. Access detailed data on the S&P 500 index using the S&P 500 Index API. Track the performance and key information of the companies that make up this major stock market index.

**Endpoint :** `https://financialmodelingprep.com/stable/sp500-constituent`

*Aucun paramètre*

---

## 187. Access comprehensive data for the Nasdaq index with the Nasdaq Index API. Monitor real-time movements and track the historical performance of companies listed on this prominent stock exchange.

**Endpoint :** `https://financialmodelingprep.com/stable/nasdaq-constituent`

*Aucun paramètre*

---

## 188. Access data on the Dow Jones Industrial Average using the Dow Jones API. Track current values, analyze trends, and get detailed information about the companies that make up this important stock index.

**Endpoint :** `https://financialmodelingprep.com/stable/dowjones-constituent`

*Aucun paramètre*

---

## 189. Retrieve historical data for the S&P 500 index using the Historical S&P 500 API. Analyze past changes in the index, including additions and removals of companies, to understand trends and performance over time.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-sp500-constituent`

*Aucun paramètre*

---

## 190. Access historical data for the Nasdaq index using the Historical Nasdaq API. Analyze changes in the index composition and view how it has evolved over time, including company additions and removals.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-nasdaq-constituent`

*Aucun paramètre*

---

## 191. Access historical data for the Dow Jones Industrial Average using the Historical Dow Jones API. Analyze changes in the index’s composition and study its performance across different periods.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-dowjones-constituent`

*Aucun paramètre*

---

## 192. Retrieve trading hours for specific stock exchanges using the Global Exchange Market Hours API. Find out the opening and closing times of global exchanges to plan your trading strategies effectively.

**Endpoint :** `https://financialmodelingprep.com/stable/exchange-market-hours?exchange=NASDAQ`

*Aucun paramètre*

---

## 193. Holidays By Exchange API

**Endpoint :** `https://financialmodelingprep.com/stable/holidays-by-exchange?exchange=NASDAQ`

*Aucun paramètre*

---

## 194. All Exchange Market Hours API

**Endpoint :** `https://financialmodelingprep.com/stable/all-exchange-market-hours`

*Aucun paramètre*

---

## 195. Access an extensive list of tracked commodities across various sectors, including energy, metals, and agricultural products. The FMP Commodities List API provides essential data on tradable commodities, giving investors the ability to explore market options in real-time.

**Endpoint :** `https://financialmodelingprep.com/stable/commodities-list`

*Aucun paramètre*

---

## 196. Access real-time price quotes for all commodities traded worldwide with the FMP Global Commodities Quotes API. Track market movements and identify investment opportunities with comprehensive price data.

**Endpoint :** `https://financialmodelingprep.com/stable/quote?symbol=GCUSD`

*Aucun paramètre*

---

## 197. Get fast and accurate quotes for commodities with the FMP Commodities Quick Quote API. Instantly access the current price, recent changes, and trading volume for various commodities in real-time.

**Endpoint :** `https://financialmodelingprep.com/stable/quote-short?symbol=GCUSD`

*Aucun paramètre*

---

## 198. Access historical end-of-day prices for various commodities with the FMP Historical Commodities Price API. Analyze past price movements, trading volume, and trends to support informed decision-making.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=GCUSD`

*Aucun paramètre*

---

## 199. Access full historical end-of-day price data for commodities with the FMP Comprehensive Commodities Price API. This API enables users to analyze long-term price trends, patterns, and market movements in great detail.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=GCUSD`

*Aucun paramètre*

---

## 200. Track real-time, short-term price movements for commodities with the FMP 1-Minute Interval Commodities Chart API. This API provides detailed 1-minute interval data, enabling precise monitoring of intraday market changes.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1min?symbol=GCUSD`

*Aucun paramètre*

---

## 201. Monitor short-term price movements with the FMP 5-Minute Interval Commodities Chart API. This API provides detailed 5-minute interval data, enabling users to track near-term price trends for more strategic trading and investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/5min?symbol=GCUSD`

*Aucun paramètre*

---

## 202. Monitor hourly price movements and trends with the FMP 1-Hour Interval Commodities Chart API. This API provides hourly data, offering a detailed look at price fluctuations throughout the trading day to support mid-term trading strategies and market analysis.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=GCUSD`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Discounted Cash Flow` | `DCF Valuation API` | `Estimate the intrinsic value of a company with the FMP Discounted Cash Flow Valuation API. Calculate the DCF valuation based on expected future cash flows and discount rates.` | ✗ |

---

## 203. Estimate the intrinsic value of a company with the FMP Discounted Cash Flow Valuation API. Calculate the DCF valuation based on expected future cash flows and discount rates.

**Endpoint :** `https://financialmodelingprep.com/stable/discounted-cash-flow?symbol=AAPL`

*Aucun paramètre*

---

## 204. Analyze a company’s value with the FMP Levered Discounted Cash Flow (DCF) API, which incorporates the impact of debt. This API provides post-debt company valuation, offering investors a more accurate measure of a company's true worth by accounting for its debt obligations.

**Endpoint :** `https://financialmodelingprep.com/stable/levered-discounted-cash-flow?symbol=AAPL`

*Aucun paramètre*

---

## 205. Run a tailored Discounted Cash Flow (DCF) analysis using the FMP Custom DCF Advanced API. With detailed inputs, this API allows users to fine-tune their assumptions and variables, offering a more personalized and precise valuation for a company.

**Endpoint :** `https://financialmodelingprep.com/stable/custom-discounted-cash-flow?symbol=AAPL`

*Aucun paramètre*

---

## 206. Run a tailored Discounted Cash Flow (DCF) analysis using the FMP Custom DCF Advanced API. With detailed inputs, this API allows users to fine-tune their assumptions and variables, offering a more personalized and precise valuation for a company.

**Endpoint :** `https://financialmodelingprep.com/stable/custom-levered-discounted-cash-flow?symbol=AAPL`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Forex` | `Forex Currency Pairs API` | `Access a comprehensive list of all currency pairs traded on the forex market with the FMP Forex Currency Pairs API. Analyze and track the performance of currency pairs to make informed investment decisions.` | ✗ |

---

## 207. Access a comprehensive list of all currency pairs traded on the forex market with the FMP Forex Currency Pairs API. Analyze and track the performance of currency pairs to make informed investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/forex-list`

*Aucun paramètre*

---

## 208. Access real-time forex quotes for currency pairs with the Forex Quote API. Retrieve up-to-date information on exchange rates and price changes to help monitor market movements.

**Endpoint :** `https://financialmodelingprep.com/stable/quote?symbol=EURUSD`

*Aucun paramètre*

---

## 209. Quickly access concise forex pair quotes with the Forex Quote Snapshot API. Get a fast look at live currency exchange rates, price changes, and volume in real time.

**Endpoint :** `https://financialmodelingprep.com/stable/quote-short?symbol=EURUSD`

*Aucun paramètre*

---

## 210. Access historical end-of-day forex prices with the Historical Forex Light Chart API. Track long-term price trends across different currency pairs to enhance your trading and analysis strategies.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=EURUSD`

*Aucun paramètre*

---

## 211. Access comprehensive historical end-of-day forex price data with the Full Historical Forex Chart API. Gain detailed insights into currency pair movements, including open, high, low, close (OHLC) prices, volume, and percentage changes.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=EURUSD`

*Aucun paramètre*

---

## 212. Access real-time 1-minute intraday forex data with the 1-Minute Forex Interval Chart API. Track short-term price movements for precise, up-to-the-minute insights on currency pair fluctuations.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1min?symbol=EURUSD`

*Aucun paramètre*

---

## 213. Track short-term forex trends with the 5-Minute Forex Interval Chart API. Access detailed 5-minute intraday data to monitor currency pair price movements and market conditions in near real-time.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/5min?symbol=EURUSD`

*Aucun paramètre*

---

## 214. Track forex price movements over the trading day with the 1-Hour Forex Interval Chart API. This tool provides hourly intraday data for currency pairs, giving a detailed view of trends and market shifts.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=EURUSD`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Crypto` | `Cryptocurrency List API` | `Access a comprehensive list of all cryptocurrencies traded on exchanges worldwide with the FMP Cryptocurrencies Overview API. Get detailed information on each cryptocurrency to inform your investment strategies.` | ✗ |

---

## 215. Access a comprehensive list of all cryptocurrencies traded on exchanges worldwide with the FMP Cryptocurrencies Overview API. Get detailed information on each cryptocurrency to inform your investment strategies.

**Endpoint :** `https://financialmodelingprep.com/stable/cryptocurrency-list`

*Aucun paramètre*

---

## 216. Access real-time quotes for all cryptocurrencies with the FMP Full Cryptocurrency Quote API. Obtain comprehensive price data including current, high, low, and open prices.

**Endpoint :** `https://financialmodelingprep.com/stable/quote?symbol=BTCUSD`

*Aucun paramètre*

---

## 217. Access real-time cryptocurrency quotes with the FMP Cryptocurrency Quick Quote API. Get a concise overview of current crypto prices, changes, and trading volume for a wide range of digital assets.

**Endpoint :** `https://financialmodelingprep.com/stable/quote-short?symbol=BTCUSD`

*Aucun paramètre*

---

## 218. Access historical end-of-day prices for a variety of cryptocurrencies with the Historical Cryptocurrency Price Snapshot API. Track trends in price and trading volume over time to better understand market behavior.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=BTCUSD`

*Aucun paramètre*

---

## 219. Access comprehensive end-of-day (EOD) price data for cryptocurrencies with the Full Historical Cryptocurrency Data API. Analyze long-term price trends, market movements, and trading volumes to inform strategic decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=BTCUSD`

*Aucun paramètre*

---

## 220. Get real-time, 1-minute interval price data for cryptocurrencies with the 1-Minute Cryptocurrency Intraday Data API. Monitor short-term price fluctuations and trading volume to stay updated on market movements.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1min?symbol=BTCUSD`

*Aucun paramètre*

---

## 221. Analyze short-term price trends with the 5-Minute Interval Cryptocurrency Data API. Access real-time, intraday price data for cryptocurrencies to monitor rapid market movements and optimize trading strategies.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/5min?symbol=BTCUSD`

*Aucun paramètre*

---

## 222. Access detailed 1-hour intraday price data for cryptocurrencies with the 1-Hour Interval Cryptocurrency Data API. Track hourly price movements to gain insights into market trends and make informed trading decisions throughout the day.

**Endpoint :** `https://financialmodelingprep.com/stable/historical-chart/1hour?symbol=BTCUSD`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Senate` | `Latest Senate Financial Disclosures API` | `Access the latest financial disclosures from U.S. Senate members with the FMP Latest Senate Financial Disclosures API. Track recent trades, asset ownership, and transaction details for enhanced transparency in government financial activities.` | ✗ |

---

## 223. Access the latest financial disclosures from U.S. Senate members with the FMP Latest Senate Financial Disclosures API. Track recent trades, asset ownership, and transaction details for enhanced transparency in government financial activities.

**Endpoint :** `https://financialmodelingprep.com/stable/senate-latest?page=0&limit=100`

*Aucun paramètre*

---

## 224. Access real-time financial disclosures from U.S. House members with the FMP Latest House Financial Disclosures API. Track recent trades, asset ownership, and financial holdings for enhanced visibility into political figures' financial activities.

**Endpoint :** `https://financialmodelingprep.com/stable/house-latest?page=0&limit=100`

*Aucun paramètre*

---

## 225. Monitor the trading activity of US Senators with the FMP Senate Trading Activity API. Access detailed information on trades made by Senators, including trade dates, assets, amounts, and potential conflicts of interest.

**Endpoint :** `https://financialmodelingprep.com/stable/senate-trades?symbol=AAPL`

*Aucun paramètre*

---

## 226. Senate Trades By Name API

**Endpoint :** `https://financialmodelingprep.com/stable/senate-trades-by-name?name=Jerry`

*Aucun paramètre*

---

## 227. Track the financial trades made by U.S. House members and their families with the FMP U.S. House Trades API. Access real-time information on stock sales, purchases, and other investment activities to gain insight into their financial decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/house-trades?symbol=AAPL`

*Aucun paramètre*

---

## 228. House Trades By Name API

**Endpoint :** `https://financialmodelingprep.com/stable/house-trades-by-name?name=James`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `ESG` | `ESG Investment Search API` | `Align your investments with your values using the FMP ESG Investment Search API. Discover companies and funds based on Environmental, Social, and Governance (ESG) scores, performance, controversies, and business involvement criteria.` | ✗ |

---

## 229. Align your investments with your values using the FMP ESG Investment Search API. Discover companies and funds based on Environmental, Social, and Governance (ESG) scores, performance, controversies, and business involvement criteria.

**Endpoint :** `https://financialmodelingprep.com/stable/esg-disclosures?symbol=AAPL`

*Aucun paramètre*

---

## 230. Access comprehensive ESG ratings for companies and funds with the FMP ESG Ratings API. Make informed investment decisions based on environmental, social, and governance (ESG) performance data.

**Endpoint :** `https://financialmodelingprep.com/stable/esg-ratings?symbol=AAPL`

*Aucun paramètre*

---

## 231. Evaluate the ESG performance of companies and funds with the FMP ESG Benchmark Comparison API. Compare ESG leaders and laggards within industries to make informed and responsible investment decisions.

**Endpoint :** `https://financialmodelingprep.com/stable/esg-benchmark`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Commitment Of Traders` | `COT Report API` | `Access comprehensive Commitment of Traders (COT) reports with the FMP COT Report API. This API provides detailed information about long and short positions across various sectors, helping you assess market sentiment and track positions in commodities, indices, and financial instruments.` | ✗ |

---

## 232. Access comprehensive Commitment of Traders (COT) reports with the FMP COT Report API. This API provides detailed information about long and short positions across various sectors, helping you assess market sentiment and track positions in commodities, indices, and financial instruments.

**Endpoint :** `https://financialmodelingprep.com/stable/commitment-of-traders-report`

*Aucun paramètre*

---

## 233. Gain in-depth insights into market sentiment with the FMP COT Report Analysis API. Analyze the Commitment of Traders (COT) reports for a specific date range to evaluate market dynamics, sentiment, and potential reversals across various sectors.

**Endpoint :** `https://financialmodelingprep.com/stable/commitment-of-traders-analysis`

*Aucun paramètre*

---

## 234. Access a comprehensive list of available Commitment of Traders (COT) reports by commodity or futures contract using the FMP COT Report List API. This API provides an overview of different market segments, allowing users to retrieve and explore COT reports for a wide variety of commodities and financial instruments.

**Endpoint :** `https://financialmodelingprep.com/stable/commitment-of-traders-list`

*Aucun paramètre*

---

## 235. Discover the most recent crowdfunding campaigns with the FMP Latest Crowdfunding Campaigns API. Stay informed on which companies and projects are actively raising funds, their financial details, and offering terms.

**Endpoint :** `https://financialmodelingprep.com/stable/crowdfunding-offerings-latest?page=0&limit=100`

*Aucun paramètre*

---

## 236. Search for crowdfunding campaigns by company name, campaign name, or platform with the FMP Crowdfunding Campaign Search API. Access detailed information to track and analyze crowdfunding activities.

**Endpoint :** `https://financialmodelingprep.com/stable/crowdfunding-offerings-search?name=enotap`

*Aucun paramètre*

---

## 237. Access detailed information on all crowdfunding campaigns launched by a specific company with the FMP Crowdfunding By CIK API.

**Endpoint :** `https://financialmodelingprep.com/stable/crowdfunding-offerings?cik=0001916078`

*Aucun paramètre*

---

## 238. Stay informed about the latest equity offerings with the FMP Equity Offering Updates API. Track new shares being issued by companies and get insights into exempt offerings and amendments.

**Endpoint :** `https://financialmodelingprep.com/stable/fundraising-latest?page=0&limit=10`

*Aucun paramètre*

---

## 239. Easily search for equity offerings by company name or stock symbol with the FMP Equity Offering Search API. Access detailed information about recent share issuances to stay informed on company fundraising activities.

**Endpoint :** `https://financialmodelingprep.com/stable/fundraising-search?name=NJOY`

*Aucun paramètre*

---

## 240. Access detailed information on equity offerings announced by specific companies with the FMP Company Equity Offerings by CIK API. Track offering activity and identify potential investment opportunities.

**Endpoint :** `https://financialmodelingprep.com/stable/fundraising?cik=0001547416`

### Paramètres

| Paramètre | Type | Exemple | Requis |
|-----------|------|---------|--------|
| `Bulk` | `Company Profile Bulk API` | `The FMP Profile Bulk API allows users to retrieve comprehensive company profile data in bulk. Access essential information, such as company details, stock price, market cap, sector, industry, and more for multiple companies in a single request.` | ✗ |

---

## 241. The FMP Profile Bulk API allows users to retrieve comprehensive company profile data in bulk. Access essential information, such as company details, stock price, market cap, sector, industry, and more for multiple companies in a single request.

**Endpoint :** `https://financialmodelingprep.com/stable/profile-bulk?part=0`

*Aucun paramètre*

---

## 242. The FMP Rating Bulk API provides users with comprehensive rating data for multiple stocks in a single request. Retrieve key financial ratings and recommendations such as overall ratings, DCF recommendations, and more for multiple companies at once.

**Endpoint :** `https://financialmodelingprep.com/stable/rating-bulk`

*Aucun paramètre*

---

## 243. The FMP DCF Bulk API enables users to quickly retrieve discounted cash flow (DCF) valuations for multiple symbols in one request. Access the implied price movement and percentage differences for all listed companies.

**Endpoint :** `https://financialmodelingprep.com/stable/dcf-bulk`

*Aucun paramètre*

---

## 244. The FMP Scores Bulk API allows users to quickly retrieve a wide range of key financial scores and metrics for multiple symbols. These scores provide valuable insights into company performance, financial health, and operational efficiency.

**Endpoint :** `https://financialmodelingprep.com/stable/scores-bulk`

*Aucun paramètre*

---

## 245. The Price Target Summary Bulk API provides a comprehensive overview of price targets for all listed symbols over multiple timeframes. With this API, users can quickly retrieve price target data, helping investors and analysts compare current prices to projected targets across different periods.

**Endpoint :** `https://financialmodelingprep.com/stable/price-target-summary-bulk`

*Aucun paramètre*

---

## 246. The ETF Holder Bulk API allows users to quickly retrieve detailed information about the assets and shares held by Exchange-Traded Funds (ETFs). This API provides insights into the weight each asset carries within the ETF, along with key financial information related to these holdings.

**Endpoint :** `https://financialmodelingprep.com/stable/etf-holder-bulk?part=1`

*Aucun paramètre*

---

## 247. The Upgrades Downgrades Consensus Bulk API provides a comprehensive view of analyst ratings across all symbols. Retrieve bulk data for analyst upgrades, downgrades, and consensus recommendations to gain insights into the market's outlook on individual stocks.

**Endpoint :** `https://financialmodelingprep.com/stable/upgrades-downgrades-consensus-bulk`

*Aucun paramètre*

---

## 248. The Key Metrics TTM Bulk API allows users to retrieve trailing twelve months (TTM) data for all companies available in the database. The API provides critical financial ratios and metrics based on each company’s latest financial report, offering insights into company performance and financial health.

**Endpoint :** `https://financialmodelingprep.com/stable/key-metrics-ttm-bulk`

*Aucun paramètre*

---

## 249. The Ratios TTM Bulk API offers an efficient way to retrieve trailing twelve months (TTM) financial ratios for stocks. It provides users with detailed insights into a company’s profitability, liquidity, efficiency, leverage, and valuation ratios, all based on the most recent financial report.

**Endpoint :** `https://financialmodelingprep.com/stable/ratios-ttm-bulk`

*Aucun paramètre*

---

## 250. The Stock Peers Bulk API allows you to quickly retrieve a comprehensive list of peer companies for all stocks in the database. By accessing this data, you can easily compare a stock’s performance with its closest competitors or similar companies within the same industry or sector.

**Endpoint :** `https://financialmodelingprep.com/stable/peers-bulk`

*Aucun paramètre*

---

## 251. The Earnings Surprises Bulk API allows users to retrieve bulk data on annual earnings surprises, enabling quick analysis of which companies have beaten, missed, or met their earnings estimates. This API provides actual versus estimated earnings per share (EPS) for multiple companies at once, offering valuable insights for investors and analysts.

**Endpoint :** `https://financialmodelingprep.com/stable/earnings-surprises-bulk?year=2025`

*Aucun paramètre*

---

## 252. The Bulk Income Statement API allows users to retrieve detailed income statement data in bulk. This API is designed for large-scale data analysis, providing comprehensive insights into a company's financial performance, including revenue, gross profit, expenses, and net income.

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 253. The Bulk Income Statement Growth API provides access to growth data for income statements across multiple companies. Track and analyze growth trends over time for key financial metrics such as revenue, net income, and operating income, enabling a better understanding of corporate performance trends.

**Endpoint :** `https://financialmodelingprep.com/stable/income-statement-growth-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 254. The Bulk Balance Sheet Statement API provides comprehensive access to balance sheet data across multiple companies. It enables users to analyze financial positions by retrieving key figures such as total assets, liabilities, and equity. Ideal for comparing the financial health and stability of different companies on a large scale.

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 255. The Balance Sheet Growth Bulk API allows users to retrieve growth data across multiple companies’ balance sheets, enabling detailed analysis of how financial positions have changed over time.

**Endpoint :** `https://financialmodelingprep.com/stable/balance-sheet-statement-growth-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 256. The Cash Flow Statement Bulk API provides access to detailed cash flow reports for a wide range of companies. This API enables users to retrieve bulk cash flow statement data, helping to analyze companies’ operating, investing, and financing activities over time.

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 257. The Cash Flow Statement Growth Bulk API allows you to retrieve bulk growth data for cash flow statements, enabling you to track changes in cash flows over time. This API is ideal for analyzing the cash flow growth trends of multiple companies simultaneously.

**Endpoint :** `https://financialmodelingprep.com/stable/cash-flow-statement-growth-bulk?year=2025&period=Q1`

*Aucun paramètre*

---

## 258. The EOD Bulk API allows users to retrieve end-of-day stock price data for multiple symbols in bulk. This API is ideal for financial analysts, traders, and investors who need to assess valuations for a large number of companies.

**Endpoint :** `https://financialmodelingprep.com/stable/eod-bulk?date=2024-10-22`

*Aucun paramètre*

---

