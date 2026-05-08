/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  tags: string[];
  imageUrl: string;
  isEnhanced: boolean;
  sellerId: string;
  createdAt: string;
}

export interface AIProcessingResult {
  enhancedImageUrl: string;
  title: string;
  description: string;
  suggestedPrice: number;
  tags: string[];
}
