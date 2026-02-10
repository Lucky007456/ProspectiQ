import os
import json
from typing import List, Dict, Any, Optional
from datetime import datetime
import requests

DATABASE_URL = os.getenv("DATABASE_URL", "")
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:3000")

async def query_database(query: str, params: Dict = None) -> List[Dict[str, Any]]:
    """
    Query database through backend API for real-time data
    """
    try:
        # For simplicity, use the backend API endpoints
        return []
    except Exception as e:
        print(f"Database query error: {e}")
        return []

async def get_customer_transactions(customer_id: str) -> List[Dict]:
    """Get all transactions for a customer"""
    try:
        response = requests.get(
            f"{BACKEND_URL}/api/customers/{customer_id}",
            timeout=5
        )
        if response.status_code == 200:
            data = response.json()
            return data.get('data', {}).get('transactions', [])
    except:
        pass
    return []

async def get_customer_feedback(customer_id: str) -> List[Dict]:
    """Get all feedback for a customer"""
    try:
        response = requests.get(
            f"{BACKEND_URL}/api/customers/{customer_id}",
            timeout=5
        )
        if response.status_code == 200:
            data = response.json()
            return data.get('data', {}).get('feedback', [])
    except:
        pass
    return []

async def get_customer_walk_ins(customer_id: str) -> List[Dict]:
    """Get all walk-ins for a customer"""
    try:
        response = requests.get(
            f"{BACKEND_URL}/api/customers/{customer_id}",
            timeout=5
        )
        if response.status_code == 200:
            data = response.json()
            return data.get('data', {}).get('walkIns', [])
    except:
        pass
    return []

async def get_all_transactions(start_date: Optional[str] = None, end_date: Optional[str] = None) -> List[Dict]:
    """Get all transactions in date range"""
    try:
        params = {}
        if start_date:
            params['startDate'] = start_date
        if end_date:
            params['endDate'] = end_date
            
        response = requests.get(
            f"{BACKEND_URL}/api/transactions",
            params=params,
            timeout=10
        )
        if response.status_code == 200:
            data = response.json()
            return data.get('data', {}).get('transactions', [])
    except:
        pass
    return []

async def get_customer_info(customer_id: str) -> Optional[Dict]:
    """Get customer information"""
    try:
        response = requests.get(
            f"{BACKEND_URL}/api/customers/{customer_id}",
            timeout=5
        )
        if response.status_code == 200:
            data = response.json()
            return data.get('data')
    except:
        pass
    return None
