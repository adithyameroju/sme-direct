/**
 * ACKO Enterprise DS — Area Chart (step), light `_Chart / Card`.
 * Figma: file zgzPlhKxDXc3E9OmfxmF9y · node 17085:179005
 * Source: Figma MCP get_design_context (footer stripped). Asset URLs expire ~7 days.
 */
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/4f9602a5-4d81-4075-af37-ab87f6d6d84d";
const imgVector1 = "https://www.figma.com/api/mcp/asset/4fece2b0-ed48-4152-bc0f-6684ed572ab7";
const imgChartWrapper = "https://www.figma.com/api/mcp/asset/e284020c-bf01-470b-ac68-480248444923";
const imgStroke = "https://www.figma.com/api/mcp/asset/db275524-a885-4e05-bf10-769e2dd5c56e";
const imgVector = "https://www.figma.com/api/mcp/asset/f06d6d15-a08d-4463-aa10-eee070773cbc";
const imgVector2 = "https://www.figma.com/api/mcp/asset/051857fd-4f7c-4459-ba4e-675c3591109f";
const imgVector3 = "https://www.figma.com/api/mcp/asset/f25b8044-a5f2-4400-a8a0-ffe3c4ce38b1";

type ChartsDotProps = {
  className?: string;
  custom?: "False";
  labelText?: string;
  showDot?: boolean;
  showLabel?: boolean;
  size?: "8";
};

function ChartsDot({ className, custom = "False", labelText = "999", showDot = true, showLabel = true, size = "8" }: ChartsDotProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-px items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] relative"} data-node-id="482:6984">
      {showDot && (
        <div className="max-h-[8px] max-w-[8px] relative shrink-0 size-[8px]" data-node-id="482:6971">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
        </div>
      )}
      {showLabel && (
        <p className="-translate-x-1/2 absolute font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none left-[calc(50%-0.5px)] not-italic text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] text-center top-[-16px] whitespace-nowrap" data-node-id="482:6973">
          {labelText}
        </p>
      )}
    </div>
  );
}

type ChartsGridProps = {
  className?: string;
  horizontal?: "False";
  showXAxis?: boolean;
  showYAxis?: boolean;
};

function ChartsGrid({ className, horizontal = "False", showXAxis = true, showYAxis = true }: ChartsGridProps) {
  return (
    <div className={className || "content-stretch flex flex-col h-[254px] items-start justify-between relative w-[401px]"} data-node-id="449:6857">
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6804">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6805">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6806">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6809">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6807">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      {showXAxis && (
        <div className="absolute bottom-[-24px] content-stretch flex font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] items-center justify-between leading-none left-[-12px] not-italic right-[-12px] text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="482:5726" data-name="X Axis">
          <p className="relative shrink-0 text-right" data-node-id="482:5514">
            Jan
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5825">
            Feb
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5840">
            Mar
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5862">
            Apr
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5891">
            May
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5927">
            Jun
          </p>
        </div>
      )}
      {showYAxis && (
        <div className="absolute bottom-[-6px] content-stretch flex flex-col font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] items-center justify-between leading-none left-[-35px] not-italic text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/xs\/font-size,12px)] text-right top-[-6px] w-[23px]" data-node-id="482:6138" data-name="Y Axis">
          <p className="relative shrink-0 w-full" data-node-id="482:6133">
            400
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6134">
            300
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6135">
            200
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6136">
            100
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6137">
            0
          </p>
        </div>
      )}
    </div>
  );
}

type ChartAreaChartProps = {
  className?: string;
  gradient?: "No";
  showGrid?: boolean;
  showLegend?: boolean;
  type?: "Step";
};

function ChartAreaChart({ className, gradient = "No", showGrid = true, showLegend = true, type = "Step" }: ChartAreaChartProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[36px] h-[246px] items-center justify-end relative w-[293px]"} data-node-id="518:112140">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="518:112141" data-name="Chart">
        {showGrid && <ChartsGrid className="absolute content-stretch flex flex-col inset-[0_1.22%_0.01%_0.98%] items-start justify-between" showYAxis={false} />}
        <div className="absolute inset-[24.23%_1.19%_0_1.19%]" data-node-id="518:112528" data-name="Chart Wrapper">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChartWrapper} />
          <div className="absolute inset-[0_0_23.93%_0]" data-node-id="518:112530" data-name="Stroke">
            <div className="absolute inset-[-0.45%_0]">
              <img alt="" className="block max-w-none size-full" src={imgStroke} />
            </div>
          </div>
          <div className="absolute contents inset-[-2.72%_-1.4%_21.21%_-1.4%]" data-node-id="518:112531" data-name="Dots">
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[36.3%_98.6%_58.26%_-1.4%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[-2.72%_78.6%_97.28%_18.6%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[19.58%_58.6%_74.98%_38.6%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[73.35%_38.6%_21.21%_58.6%] items-center" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[28.75%_18.6%_65.8%_78.6%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[27.12%_-1.4%_67.44%_98.6%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
          </div>
        </div>
      </div>
      {showLegend && (
        <div className="content-center flex flex-wrap gap-[16px] items-center relative shrink-0" data-node-id="518:112152" data-name="Charts / Legend">
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:112152;449:7451" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-1,#6841e6)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:112152;449:7451;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:112152;449:7451;449:7448">
              Item 1
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChartCard() {
  return (
    <div className="bg-[var(--base\/card,white)] border-[length:var(--border-width\/border,1px)] border-[var(--base\/border,#e5e5e5)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--border-radius\/rounded-lg,8px)] shadow-[var(--shadow\/xs\/offset-x,0px)_var(--shadow\/xs\/offset-y,1px)_var(--shadow\/xs\/blur-radius,2px)_var(--shadow\/xs\/spread-radius,0px)_var(--shadow\/xs\/color,rgba(0,0,0,0.05))] size-full" data-node-id="17085:179005" data-name="_Chart / Card">
      <div className="border-[var(--base\/border,#e5e5e5)] border-b-[length:var(--border-width\/border,1px)] border-solid content-stretch flex items-center px-[var(--spacing\/3,12px)] py-[var(--spacing\/2-5,10px)] relative shrink-0 w-full" data-node-id="17085:179006" data-name="Header Wrapper">
        <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing\/1-5,6px)] items-center min-w-px relative" data-node-id="17085:179007" data-name="Text Wrapper">
          <div className="relative shrink-0 size-[16px]" data-node-id="17085:179008" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I17085:179008;21003:91162" data-name="Lucide Icon / AreaChart">
              <div className="absolute inset-[12.5%]" data-node-id="I17085:179008;21003:91162;5197:157" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
            </div>
          </div>
          <p className="flex-[1_0_0] font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] min-w-px not-italic relative text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)]" data-node-id="17085:179009">
            Chart
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing\/1,4px)] items-center relative shrink-0" data-node-id="17085:179010" data-name="Docs Link">
          <a className="[text-decoration-skip-ink:none] block cursor-pointer decoration-solid font-['Euclid_Circular_B:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-[rgba(0,0,0,0.88)] underline whitespace-nowrap" href="https://ui.shadcn.com/charts#area-chart" data-node-id="17085:179011" target="_blank">
            View docs
          </a>
          <div className="relative shrink-0 size-[16px]" data-node-id="21095:156958" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:156958;21003:91162" data-name="Lucide Icon / ExternalLink">
              <div className="absolute inset-[12.5%]" data-node-id="I21095:156958;21003:91162;5197:1047" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing\/6,24px)] items-start p-[var(--spacing\/6,24px)] relative shrink-0 w-full" data-node-id="17085:179013" data-name="Content Wrapper">
        <div className="content-stretch flex flex-col gap-[var(--spacing\/1-5,6px)] items-start not-italic relative shrink-0 w-full" data-node-id="17848:405671" data-name="Card / Header">
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:SemiBold',sans-serif)] leading-none relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/base\/font-size,16px)] tracking-[var(--font\/letter-spacing\/tight,-0.4px)] w-full" data-node-id="17848:405672">
            Area Chart - Step
          </p>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17848:405673">
            Showing total visitors for the last 6 months
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[235px] items-start relative shrink-0 w-full" data-node-id="17085:179015" data-name="Chart Wrapper">
          <ChartAreaChart className="content-stretch flex flex-col gap-[36px] h-[200px] items-center justify-end relative shrink-0 w-full" showLegend={false} />
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing\/2,8px)] items-start relative shrink-0 w-full" data-node-id="17085:179017" data-name="Card Footer">
          <div className="content-stretch flex gap-[var(--spacing\/2,8px)] items-center relative shrink-0 w-full" data-node-id="17085:179018" data-name="Text + Icon">
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Medium',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/sm\/font-size,14px)] whitespace-nowrap" data-node-id="17085:179019">
              Trending up by 5.2% this month
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="21095:190209" data-name="IconPlaceholder">
              <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:190209;21003:91162" data-name="Lucide Icon / TrendingUp">
                <div className="absolute inset-[29.17%_8.33%]" data-node-id="I21095:190209;21003:91162;5197:2791" data-name="Vector">
                  <div className="absolute inset-[-11.25%_-5.62%_-11.25%_-5.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17085:179021">
            January - June 2024
          </p>
        </div>
      </div>
    </div>
  );
}
