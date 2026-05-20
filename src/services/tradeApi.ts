export interface HSCodeSearchResult {
  hsn_code: string;
  description: string;
  match_score: number;
}

export interface HSCodeLookupResult {
  hsn_code: string;
  schedule: string;
  description: string;
  hierarchy: {
    section: { code: string; description: string };
    chapter: { code: string; description: string };
    heading: { code: string; description: string };
    sub_heading: { code: string; description: string };
    tariff_item?: { code: string; description: string };
  };
}

export interface HSTaxResult {
  hsn_code: string;
  gst_rate: number;
  gst_breakdown: { cgst: number; sgst: number; igst: number };
  cess_breakdown: string;
  is_exempted: boolean;
  exemption_status: string;
  last_updated: string;
  schedule: string;
  source?: string;
}

export interface UnComtradeResult {
  refPeriod: string;
  cmdCode: string;
  reporterCode: string;
  reporter: string;
  partnerCode: string;
  partner: string;
  flowCode: string;
  flow: string;
  primaryValue: number;
  primaryQuantity?: number;
  qtyUnit: string;
}

export interface ApiServiceState {
  fastgstKey: string | null;
  comtradeKey: string | null;
  lastFetched: Record<string, number>;
}

const API_CACHE_DURATION = 30 * 60 * 1000;

export class TradeApiService {
  private fastgstKey: string = '';
  private comtradeKey: string = '';

  constructor() {
    if (typeof window !== 'undefined') {
      this.fastgstKey = localStorage.getItem('intrade_fastgst_key') || '';
      this.comtradeKey = localStorage.getItem('intrade_comtrade_key') || '';
    }
  }

  setFastGSTKey(key: string) {
    this.fastgstKey = key;
    if (typeof window !== 'undefined') {
      localStorage.setItem('intrade_fastgst_key', key);
    }
  }

  setComtradeKey(key: string) {
    this.comtradeKey = key;
    if (typeof window !== 'undefined') {
      localStorage.setItem('intrade_comtrade_key', key);
    }
  }

  hasFastGSTKey(): boolean {
    return this.fastgstKey.length > 0;
  }

  hasComtradeKey(): boolean {
    return this.comtradeKey.length > 0;
  }

  private getCacheKey(endpoint: string, params: Record<string, string>): string {
    return `${endpoint}:${Object.entries(params).sort().join('&')}`;
  }

  private isCacheValid(endpoint: string, params: Record<string, string>): boolean {
    if (typeof window === 'undefined') return false;
    const key = this.getCacheKey(endpoint, params);
    const cached = sessionStorage.getItem(`intrade_cache_${key}`);
    if (!cached) return false;
    try {
      const { timestamp } = JSON.parse(cached);
      return Date.now() - timestamp < API_CACHE_DURATION;
    } catch {
      return false;
    }
  }

  private getCached<T>(endpoint: string, params: Record<string, string>): T | null {
    if (typeof window === 'undefined') return null;
    const key = this.getCacheKey(endpoint, params);
    const cached = sessionStorage.getItem(`intrade_cache_${key}`);
    if (!cached) return null;
    try {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp > API_CACHE_DURATION) return null;
      return data as T;
    } catch {
      return null;
    }
  }

  private setCache(endpoint: string, params: Record<string, string>, data: unknown) {
    if (typeof window === 'undefined') return;
    const key = this.getCacheKey(endpoint, params);
    sessionStorage.setItem(`intrade_cache_${key}`, JSON.stringify({ data, timestamp: Date.now() }));
  }

  async searchHSN(query: string): Promise<HSCodeSearchResult[]> {
    const cached = this.getCached<HSCodeSearchResult[]>('/search/hsn', { query });
    if (cached) return cached;

    if (!this.fastgstKey) {
      throw new Error('FASTGST_API_KEY_MISSING');
    }

    const response = await fetch(
      `https://api.taxlookup.fastgst.in/search/hsn?query=${encodeURIComponent(query)}`,
      {
        headers: {
          'X-API-Key': this.fastgstKey,
          'accept': '*/*',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const json = await response.json();
    if (!json.success) throw new Error(json.message || 'API request failed');

    const results: HSCodeSearchResult[] = [];
    for (const item of json.data) {
      for (const match of item.matches || []) {
        results.push({
          hsn_code: match.hsn_code,
          description: match.description,
          match_score: match.match_score,
        });
      }
    }

    this.setCache('/search/hsn', { query }, results);
    return results;
  }

  async getHSNDetails(code: string): Promise<HSCodeLookupResult | null> {
    const cached = this.getCached<HSCodeLookupResult>('/search/hsn/{code}', { code });
    if (cached) return cached;

    if (!this.fastgstKey) {
      throw new Error('FASTGST_API_KEY_MISSING');
    }

    const response = await fetch(
      `https://api.taxlookup.fastgst.in/search/hsn/${code}`,
      {
        headers: {
          'X-API-Key': this.fastgstKey,
          'accept': '*/*',
        },
      }
    );

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`API error: ${response.status}`);
    }

    const json = await response.json();
    if (!json.success) throw new Error(json.message || 'API request failed');

    this.setCache('/search/hsn/{code}', { code }, json.data);
    return json.data;
  }

  async getHSNTaxes(code: string): Promise<HSTaxResult | null> {
    const cached = this.getCached<HSTaxResult>('/search/hsn/{code}/taxes', { code });
    if (cached) return cached;

    if (!this.fastgstKey) {
      throw new Error('FASTGST_API_KEY_MISSING');
    }

    const response = await fetch(
      `https://api.taxlookup.fastgst.in/search/hsn/${code}/taxes`,
      {
        headers: {
          'X-API-Key': this.fastgstKey,
          'accept': '*/*',
        },
      }
    );

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`API error: ${response.status}`);
    }

    const json = await response.json();
    if (!json.success) throw new Error(json.message || 'API request failed');

    this.setCache('/search/hsn/{code}/taxes', { code }, json.data);
    return json.data;
  }

  async getComtradeIndia(hsCode: string, period: string = '2023'): Promise<UnComtradeResult[]> {
    if (!this.comtradeKey) {
      throw new Error('COMTRADE_API_KEY_MISSING');
    }

    const params = { hsCode, period };
    const cached = this.getCached<UnComtradeResult[]>(this.comtradeKey, params);
    if (cached) return cached;

    const response = await fetch(
      `https://comtradeapi.un.org/data/v1/get/C/A/HS?cmdCode=${hsCode}&period=${period}&reporterCode=124&partnerCode=0&flowCode=X&maxrecords=20&subscription-key=${this.comtradeKey}`,
      {
        headers: { 'accept': '*/*' },
      }
    );

    if (!response.ok) {
      throw new Error(`Comtrade API error: ${response.status}`);
    }

    const json = await response.json();
    const results: UnComtradeResult[] = (json.data || []).map((row: Record<string, unknown>) => ({
      refPeriod: row.refPeriod,
      cmdCode: String(row.cmdCode || ''),
      reporterCode: String(row.reporterCode || ''),
      reporter: String(row.reporter || ''),
      partnerCode: String(row.partnerCode || ''),
      partner: String(row.partner || ''),
      flowCode: String(row.flowCode || ''),
      flow: String(row.flow || ''),
      primaryValue: Number(row.primaryValue || 0),
      primaryQuantity: row.primaryQuantity ? Number(row.primaryQuantity) : undefined,
      qtyUnit: String(row.qtyUnit || ''),
    }));

    this.setCache(this.comtradeKey, params, results);
    return results;
  }

  clearCache() {
    if (typeof window === 'undefined') return;
    const keys = Object.keys(sessionStorage).filter(k => k.startsWith('intrade_cache_'));
    keys.forEach(k => sessionStorage.removeItem(k));
  }
}

export const apiService = new TradeApiService();