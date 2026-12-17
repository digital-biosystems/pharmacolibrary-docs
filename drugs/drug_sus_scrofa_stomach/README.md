<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sus scrofa stomach&quot;}]"></div>

# Sus scrofa stomach

- **generic name:** Sus scrofa stomach
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14234](https://go.drugbank.com/drugs/DB14234) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 06:04 | 10:56 | 0/0/0 | 0/0/0 | 0/0/0 | 354,096/12,504 | einfracz / qwen3.8-27b | 7 | 2/3 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 106 matched, 91 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_20 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bitar_1986.pdf` | Bitar KN et al., Stoichiometry of contraction and Ca2+ m…, The Journal of biological c… (1986) | pd | 5 |  | [3491074](https://www.ncbi.nlm.nih.gov/pubmed/3491074) | metadata signals extractable PD data (EC50) |
| `Cherner_1990.pdf` | Cherner JA et al., Cholinergic desensitization of pepsinog…, Journal of cellular physiol… (1990) | pd | 5 | [10.1002/jcp.1041420107](https://doi.org/10.1002/jcp.1041420107) | [2298823](https://www.ncbi.nlm.nih.gov/pubmed/2298823) | metadata signals extractable PD data (EC50) |
| `Bishop_1995.pdf` | Bishop LA et al., The use of receptor desensitization to…, British journal of pharmaco… (1995) | pd | 4 | [10.1111/j.1476-5381.1995.tb13232.x](https://doi.org/10.1111/j.1476-5381.1995.tb13232.x) | [7881733](https://www.ncbi.nlm.nih.gov/pubmed/7881733) | metadata signals extractable PD data (concentration-effect) |
| `Clark_2000.pdf` | Clark JF et al., Intact smooth muscle metabolism: its re…, Frontiers in bioscience : a… (2000) | pd | 4 | [10.2741/a489](https://doi.org/10.2741/a489) | [10966870](https://www.ncbi.nlm.nih.gov/pubmed/10966870) | metadata signals extractable PD data (EC50) |
| `Desai_1994.pdf` | Desai KM et al., Nitric oxide, and not vasoactive intest…, British journal of pharmaco… (1994) | pd | 4 | [10.1111/j.1476-5381.1994.tb17124.x](https://doi.org/10.1111/j.1476-5381.1994.tb17124.x) | [7534182](https://www.ncbi.nlm.nih.gov/pubmed/7534182) | metadata signals extractable PD data (IC50) |
| `Felley_1992.pdf` | Felley CP et al., Chief cells possess a receptor with hig…, The American journal of phy… (1992) | pd | 4 | [10.1152/ajpgi.1992.263.6.G901](https://doi.org/10.1152/ajpgi.1992.263.6.G901) | [1335692](https://www.ncbi.nlm.nih.gov/pubmed/1335692) | metadata signals extractable PD data (EC50) |
| `Gespach_1982.pdf` | Gespach C et al., Histamine interaction on surface recogn…, FEBS letters (1982) | pd | 4 | [10.1016/0014-5793(82)81077-6](https://doi.org/10.1016/0014-5793(82)81077-6) | [6295814](https://www.ncbi.nlm.nih.gov/pubmed/6295814) | metadata signals extractable PD data (EC50) |
| `Grider_1990.pdf` | Grider JR et al., Distinct receptors for cholecystokinin…, The American journal of phy… (1990) | pd | 4 | [10.1152/ajpgi.1990.259.2.G184](https://doi.org/10.1152/ajpgi.1990.259.2.G184) | [2382717](https://www.ncbi.nlm.nih.gov/pubmed/2382717) | metadata signals extractable PD data (IC50) |
| `Katsoulis_1987.pdf` | Katsoulis S et al., Effects of guinea pig neurotensin ([Ser…, European journal of pharmac… (1987) | pd | 4 | [10.1016/0014-2999(87)90293-7](https://doi.org/10.1016/0014-2999(87)90293-7) | [3653250](https://www.ncbi.nlm.nih.gov/pubmed/3653250) | metadata signals extractable PD data (EC50) |
| `Lotti_1989.pdf` | Lotti VJ et al., A new potent and selective non-peptide…, European journal of pharmac… (1989) | pd | 4 | [10.1016/0014-2999(89)90290-2](https://doi.org/10.1016/0014-2999(89)90290-2) | [2721567](https://www.ncbi.nlm.nih.gov/pubmed/2721567) | metadata signals extractable PD data (IC50) |
| `Menozzi_1991.pdf` | Menozzi D et al., Inhibition of peptidases potentiates en…, The American journal of phy… (1991) | pd | 4 | [10.1152/ajpgi.1991.261.3.G476](https://doi.org/10.1152/ajpgi.1991.261.3.G476) | [1679601](https://www.ncbi.nlm.nih.gov/pubmed/1679601) | metadata signals extractable PD data (EC50) |
| `Milenov_1983.pdf` | Milenov K et al., Effect of prostacyclin (PGI2) on the me…, Methods and findings in exp… (1983) | pd | 4 |  | [6353090](https://www.ncbi.nlm.nih.gov/pubmed/6353090) | metadata signals extractable PD data (concentration-effect) |
| `Muramatsu_1988.pdf` | Muramatsu I et al., Distinctive actions of epidermal growth…, The Journal of pharmacology… (1988) | pd | 4 |  | [3259262](https://www.ncbi.nlm.nih.gov/pubmed/3259262) | metadata signals extractable PD data (EC50) |
| `Qian_1993.pdf` | Qian JM et al., Gastrin and CCK activate phospholipase…, The American journal of phy… (1993) | pd | 4 | [10.1152/ajpgi.1993.264.4.G718](https://doi.org/10.1152/ajpgi.1993.264.4.G718) | [8476056](https://www.ncbi.nlm.nih.gov/pubmed/8476056) | metadata signals extractable PD data (EC50) |
| `Rakovska_1984.pdf` | Rakovska A et al., Antagonistic effect of SC-19220 on the…, Archives internationales de… (1984) | pd | 4 |  | [6145394](https://www.ncbi.nlm.nih.gov/pubmed/6145394) | metadata signals extractable PD data (concentration-effect) |
| `Severi_1991.pdf` | Severi C et al., Different receptors mediate the action…, The American journal of phy… (1991) | pd | 4 | [10.1152/ajpgi.1991.260.5.G683](https://doi.org/10.1152/ajpgi.1991.260.5.G683) | [1852115](https://www.ncbi.nlm.nih.gov/pubmed/1852115) | metadata signals extractable PD data (IC50) |
| `Stanovnik_2000.pdf` | Stanovnik L, Determining the parameters of concentra…, Pflugers Archiv : European… (2000) | pd | 4 | [10.1007/s004240000063](https://doi.org/10.1007/s004240000063) | [28008539](https://www.ncbi.nlm.nih.gov/pubmed/28008539) | metadata signals extractable PD data (EC50) |
| `Sutliff_1990.pdf` | Sutliff VE et al., Binding of 125I-CCK-8 and 125I-gastrin-…, Biochimica et biophysica ac… (1990) | pd | 4 | [10.1016/0167-4889(90)90050-n](https://doi.org/10.1016/0167-4889(90)90050-n) | [2322595](https://www.ncbi.nlm.nih.gov/pubmed/2322595) | metadata signals extractable PD data (IC50) |
| `Wiley_1991.pdf` | Wiley JW et al., Mechanism of action of peptide YY to in…, Gastroenterology (1991) | pd | 4 | [10.1016/0016-5085(91)90257-l](https://doi.org/10.1016/0016-5085(91)90257-l) | [1848199](https://www.ncbi.nlm.nih.gov/pubmed/1848199) | metadata signals extractable PD data (EC50) |
| `Zhang_1990.pdf` | Zhang L et al., Characterization of beta-adrenoreceptor…, The American journal of phy… (1990) | pd | 4 | [10.1152/ajpgi.1990.259.3.G436](https://doi.org/10.1152/ajpgi.1990.259.3.G436) | [1698037](https://www.ncbi.nlm.nih.gov/pubmed/1698037) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 06:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ansorg_2002 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial susceptibility study of an antiseptic (Lavasept) and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Bishop_1995 | irrelevant | 0 | 0 | The paper is an in-vitro receptor pharmacology study on guinea-pig stomach muscle, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Bitar_1986 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies on guinea pig gastric smooth muscle cells regarding calcium mobilization and contraction, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Cherner_1990 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on guinea pig chief cells focusing on cholinergic desensitization and calcium mobilization, not pharmacokinetics. |
| popPK | Cherner_1990_2 | irrelevant | 0 | 0 | The study investigates the mechanism of action of atrial natriuretic factor on guanylate cyclase in guinea pig stomach cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Clark_2000 | irrelevant | 0 | 0 | The paper is a mechanistic study on smooth muscle metabolism and cyanide poisoning, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Collins_1982 | irrelevant | 0 | 0 | The paper describes a pharmacodynamic study of smooth muscle contraction in guinea pigs, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Desai_1994 | irrelevant | 0 | 0 | The paper is a mechanistic study on neurotransmitters in the guinea pig stomach and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Felley_1992 | irrelevant | 0 | 0 | The study investigates the mechanism of pepsinogen release in guinea pig chief cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Gerner_1978 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of stomach pressure responses to hormones, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Gespach_1982 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding and cAMP production in guinea pig stomach cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Ghosh_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketorolac (a model drug) in rats and pigs, not the drug sus_scrofa_stomach. |
| popPK | Grider_1990 | irrelevant | 0 | 0 | The paper describes receptor pharmacology in guinea pig stomach muscle cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Gu_1994 | irrelevant | 0 | 0 | The paper describes in vitro pharmacological mechanisms of galanin and VIP on guinea pig gastric smooth muscle cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Hazelhoff_1982 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of valeriana compounds on guinea-pig smooth muscle, not the pharmacokinetics of sus_scrofa_stomach. |
| popPK | Henze_2021 | irrelevant | 0 | 0 | The study characterizes gastrointestinal transit and luminal conditions in pigs using a motility capsule, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the drug sus_scrofa_stomach. |
| popPK | Hernandez-Leyva_2026 | irrelevant | 0 | 0 | The paper investigates the relationship between gut microbiota and breath volatile organic compounds (VOCs) in humans and mice, and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Holton_1975 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Holton_1976 | irrelevant | 0 | 0 | The paper describes acid secretion in guinea-pig stomachs, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Hosoe_1999 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of erdosteine on mucin viscosity and airway clearance, not the pharmacokinetic parameters of sus_scrofa_stomach. |
| popPK | Ishizawa_1980 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of lanthanum on guinea-pig stomach muscle contraction, not the pharmacokinetics of sus_scrofa_stomach. |
| popPK | Katsoulis_1987 | irrelevant | 0 | 0 | The paper describes the pharmacodynamic effects of neurotensin on gastrointestinal smooth muscle, not the pharmacokinetics of sus_scrofa_stomach. |
| popPK | Kim_2008 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on the effects of spermidine on guinea-pig stomach smooth muscle contractions and calcium currents, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Kitsukawa_1996 | irrelevant | 0 | 0 | The study investigates receptor binding and signaling in guinea pig gastric chief cells, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Kurosawa_1991 | irrelevant | 0 | 0 | The paper is a pharmacological study on dopamine receptors in guinea pig stomach smooth muscle, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Lacroix_2025 | irrelevant | 0 | 0 | The study is an in vitro PK/PD modeling of polymyxin B against bacteria, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study is an in vitro investigation of pharmacobezoar formation using a pig stomach model, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Lin_1986 | irrelevant | 0 | 0 | The paper describes pharmacodynamic effects (receptor affinity, acid output, cytoprotection) of nizatidine, not the pharmacokinetics of sus_scrofa_stomach. |
| popPK | Lotti_1989 | irrelevant | 0 | 0 | The paper describes a pharmacological study of a gastrin antagonist (L-365,260) and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Mai_1996 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study on guinea-pig stomach smooth muscle regarding local anesthetics, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Maierhofer_2007 | irrelevant | 0 | 0 | The paper describes the synthesis of carbohydrate ligands and their binding affinity to wheat germ agglutinin (WGA) in an in vitro assay, containing no pharmacokinetic data for the drug sus_scrofa_stomach. |
| popPK | Menozzi_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of peptidase inhibition on gastric muscle contraction, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Milenov_1983 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of prostacyclin's effect on guinea-pig stomach muscle strips, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Milenov_1987 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on neurotensin's effect on guinea-pig gastric smooth muscle, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Missiaen_1989 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on Ca2+-ATPase enzyme kinetics and phospholipid interactions, not a pharmacokinetic study of a drug. |
| popPK | Miyazaki_2016 | irrelevant | 0 | 0 | The paper describes the development and performance of an endoscopic catheter in porcine stomachs and humans, containing no pharmacokinetic data for the drug sus_scrofa_stomach. |
| popPK | Moretti_1965 | irrelevant | 0 | 0 | no_text gate: only 87 chars of text extracted (&lt; 400) |
| popPK | Muramatsu_1988 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of epidermal growth factor-urogastrone on guinea pig stomach smooth muscle, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Nakajima_2000 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and mechanism of action of Z-338 in guinea-pig stomach tissue, not the pharmacokinetics of sus_scrofa_stomach. |
| popPK | Oishi_2000 | irrelevant | 0 | 0 | The paper describes a mechanistic study of smooth muscle contraction in guinea pigs, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Qian_1993 | irrelevant | 0 | 0 | The study investigates the mechanism of pepsinogen release in guinea pig chief cells and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Raffaniello_1992 | irrelevant | 0 | 0 | The paper is a mechanistic study on protein kinase C activity in guinea pig gastric chief cells, not a pharmacokinetic study of a drug. |
| popPK | Raffaniello_1994 | irrelevant | 0 | 0 | The paper is a mechanistic study on protein kinase C expression in guinea-pig stomach cells and does not report any pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Rakovska_1984 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of SC-19220 on guinea-pig gastric muscle, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Rakovska_1986 | irrelevant | 0 | 0 | The paper describes in-vitro pharmacological mechanisms of cholecystokinin on smooth muscle, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Raufman_1987 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on prostaglandin effects on guinea pig chief cells, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Raufman_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of phosphodiesterase inhibitors on guinea pig chief cells, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Rühl_2005 | irrelevant | 0 | 0 | The paper investigates the expression of the peptide transporter PEPT2 in the enteric nervous system using a fluorescent tracer, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Severi_1989 | irrelevant | 0 | 0 | The study is a pharmacological characterization of a bombesin receptor antagonist in guinea pig smooth muscle cells, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Severi_1991 | irrelevant | 0 | 0 | The study investigates receptor pharmacology and smooth muscle contractility in guinea pigs, not the pharmacokinetics of the drug sus_scrofa_stomach. |
| popPK | Severi_1999 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on smooth muscle desensitization in guinea pigs, not a pharmacokinetic study of a drug. |
| popPK | Sim_2001 | irrelevant | 0 | 0 | The paper is a mechanistic study on capsaicin's effect on calcium channels in guinea-pig stomach smooth muscle, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | So_2003 | irrelevant | 0 | 0 | The paper is a mechanistic electrophysiology study on muscarinic receptors in guinea pig gastric smooth muscle and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | So_2003_2 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of ion channels in gastric smooth muscle, not the pharmacokinetics of a drug. |
| popPK | Stanovnik_2000 | irrelevant | 0 | 0 | The paper describes in-vitro pharmacodynamics (concentration-response) of histamine in guinea pig stomach, not pharmacokinetics of a drug. |
| popPK | Stanovnik_2000_2 | irrelevant | 0 | 0 | The paper reports concentration-response parameters (EC50, pA2) for histamine and famotidine in guinea pigs, not pharmacokinetic parameters for sus_scrofa_stomach. |
| popPK | Sutliff_1986 | irrelevant | 0 | 0 | The paper is a mechanistic study on guinea pig chief cells regarding peptide signaling and pepsinogen secretion, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Sutliff_1990 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding studies in guinea-pig stomach cells, not pharmacokinetic parameters for the drug sus_scrofa_stomach. |
| popPK | Warneboldt_2016 | irrelevant | 0 | 0 | The paper investigates the survival of the bacterium Streptococcus suis in pig stomach contents, not the pharmacokinetics of a drug named sus_scrofa_stomach. |
| popPK | Wiley_1991 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on peptide YY's effect on guinea pig stomach motility, not a pharmacokinetic study of sus_scrofa_stomach. |
| popPK | Zagorodnyuk_1997 | irrelevant | 0 | 0 | The paper is a pharmacological study on neuromuscular transmission in guinea-pig stomach, not a pharmacokinetic study of the drug sus_scrofa_stomach. |
| popPK | Zhang_1990 | irrelevant | 0 | 0 | The paper characterizes beta-adrenergic receptors in guinea pig stomach smooth muscle cells and does not report pharmacokinetic parameters for the drug sus_scrofa_stomach. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsus_scrofa_stomach%5D&amp;body=Drug%3A%20sus_scrofa_stomach%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sus_scrofa_stomach%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
