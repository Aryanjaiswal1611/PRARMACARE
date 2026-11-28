import unittest
from forecast_model import forecast

class ForecastTests(unittest.TestCase):
    def test_upward_trend_estimates_next_month(self):
        result=forecast([50,60,70,80],30,stock=40,minimum=20)
        self.assertEqual(result["nextMonthEstimate"],90)
        self.assertEqual(result["expectedDemand"],90)
        self.assertEqual(result["suggestedOrder"],70)
    def test_zero_demand(self):
        result=forecast([0,0,0],30,stock=5,minimum=2)
        self.assertEqual(result["expectedDemand"],0)
        self.assertIsNone(result["daysOfCover"])
    def test_requires_three_months(self):
        with self.assertRaises(ValueError):
            forecast([10,20],30,0,0)
    def test_rejects_negative_sales(self):
        with self.assertRaises(ValueError):
            forecast([10,-2,30],30,0,0)

if __name__=="__main__":
    unittest.main()
