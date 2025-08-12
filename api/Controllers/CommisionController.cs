using Microsoft.AspNetCore.Mvc;

namespace FCamara.CommissionCalculator.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CommisionController : ControllerBase
    {
        [ProducesResponseType(typeof(CommissionCalculationResponse), 200)]
        [HttpPost]
        public IActionResult Calculate(CommissionCalculationRequest calculationRequest)
        {
            // Extract inputs
            int localSales = calculationRequest.LocalSalesCount;
            int foreignSales = calculationRequest.ForeignSalesCount;
            decimal averageSale = calculationRequest.AverageSaleAmount;

            // FCamara commissions
            decimal fCamaraLocal = 0.20m * localSales * averageSale;
            decimal fCamaraForeign = 0.35m * foreignSales * averageSale;
            decimal fCamaraTotal = fCamaraLocal + fCamaraForeign;

            // Competitor commissions
            decimal competitorLocal = 0.02m * localSales * averageSale;
            decimal competitorForeign = 0.0755m * foreignSales * averageSale;
            decimal competitorTotal = competitorLocal + competitorForeign;

            // Return calculated response
            return Ok(new CommissionCalculationResponse()
            {
                FCamaraCommissionAmount = fCamaraTotal,
                CompetitorCommissionAmount = competitorTotal
            });
        }
    }

    public class CommissionCalculationRequest
    {
        public int LocalSalesCount { get; set; }
        public int ForeignSalesCount { get; set; }
        public decimal AverageSaleAmount { get; set; }
    }

    public class CommissionCalculationResponse
    {
        public decimal FCamaraCommissionAmount { get; set; }
        public decimal CompetitorCommissionAmount { get; set; }
    }
}
