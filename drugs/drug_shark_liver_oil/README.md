<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Shark liver oil&quot;}]"></div>

# Shark liver oil

- **generic name:** Shark liver oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11088](https://go.drugbank.com/drugs/DB11088) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Shark_liver_oil">Wikipedia</a></small></p>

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
| 2026-12-12 13:46 | 7:55 | 0/0/0 | 0/0/0 | 0/0/0 | 242,748/9,125 | einfracz / qwen3.8-27b | 7 | 5/2 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 99 matched, 76 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Abdelmawla_2001.pdf` | Abdelmawla AH et al., Comparison of the effects of nadolol an…, British journal of clinical… (2001) | pd | 4 | [10.1046/j.0306-5251.2001.01404.x](https://doi.org/10.1046/j.0306-5251.2001.01404.x) | [11422018](https://www.ncbi.nlm.nih.gov/pubmed/11422018) | metadata signals extractable PD data (Emax) |
| `Zembowicz_1990.pdf` | Zembowicz A et al., Vasorelaxant and platelet-suppressant p…, Polish journal of pharmacol… (1990) | pd | 4 |  | [2124687](https://www.ncbi.nlm.nih.gov/pubmed/2124687) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 13:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Rahman_1997 | irrelevant | 0 | 0 | The paper is a review of terbinafine (an antifungal agent), not shark_liver_oil. |
| popPK | Abdelmawla_2001 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of beta-blockers (nadolol and bisoprolol) on vein dilation and does not contain any pharmacokinetic data for shark_liver_oil. |
| popPK | Asanga_2024 | irrelevant | 0 | 0 | The study focuses on the antidotal effects of Solanum anomalum on doxorubicin-induced toxicity in rats, not on the pharmacokinetics of shark liver oil. |
| popPK | Benredjem_2019 | irrelevant | 0 | 0 | The paper investigates pharmacodynamics and signaling profiles of GPCR ligands (opioids and adrenergics) and does not report pharmacokinetic parameters for shark_liver_oil. |
| popPK | Bian_2022 | irrelevant | 0 | 0 | The paper is an immunological study on RSV vaccines in mice and does not involve shark_liver_oil or any pharmacokinetic parameters. |
| popPK | Boutary_2025 | irrelevant | 0 | 0 | The study focuses on siRNA PMP22-SQ nanoparticles, not shark liver oil. |
| popPK | Brewer_2018 | irrelevant | 0 | 0 | The paper describes a vaccine delivery system study in mice focusing on antigen clearance and immune response, not the pharmacokinetic parameters of shark liver oil as a drug. |
| popPK | Brunengraber_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of mevalonate in isolated rat kidneys, not shark_liver_oil. |
| popPK | Cattel_1995 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of azasqualene derivatives (OSC inhibitors) in mice, not shark liver oil. |
| popPK | Cayre_2018 | irrelevant | 0 | 0 | The paper studies squalene-based nanoparticles and does not investigate the pharmacokinetics of shark liver oil. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of resveratrol in rat arteries, not the pharmacokinetics of shark liver oil. |
| popPK | Chen_2016_2 | irrelevant | 0 | 0 | The study investigates the vasorelaxant effects of simvastatin in rat arteries and does not report pharmacokinetic parameters for shark liver oil. |
| popPK | Colombo_2019 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro characterization of nanolipid-trehalose conjugates, not on the pharmacokinetics of shark liver oil. |
| popPK | Del_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of opticin, not shark liver oil. |
| popPK | Dollinger_2025 | irrelevant | 0 | 0 | The paper studies influenza vaccine adjuvants in mice and does not report pharmacokinetic parameters for shark_liver_oil. |
| popPK | Dong_2025 | irrelevant | 0 | 0 | The paper investigates the role of squalene epoxidase in bladder cancer progression and does not study shark liver oil or its pharmacokinetics. |
| popPK | Ebihara_2016 | irrelevant | 0 | 0 | The paper studies TAK-475 (lapaquistat), not shark_liver_oil. |
| popPK | Frapporti_2022 | irrelevant | 0 | 0 | The study focuses on the in vitro characterization of squalene-based nano-assemblies coupled with trehalose, not the pharmacokinetics of shark liver oil. |
| popPK | Gaudin_2014 | irrelevant | 0 | 0 | The study investigates squalenoyl adenosine nanoparticles for neuroprotection, not the pharmacokinetics of shark liver oil. |
| popPK | Gaudin_2015 | irrelevant | 0 | 0 | The study investigates squalenoyl adenosine nanoparticles, which contain squalene, but does not report pharmacokinetic parameters for shark liver oil. |
| popPK | Gilzad-Kohan_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a glucosamine-based di-peptide (GVG) in rats, not shark liver oil. |
| popPK | Gylling_1994 | irrelevant | 0 | 0 | The paper studies the metabolism of squalene, not shark liver oil. |
| popPK | Gylling_1995 | irrelevant | 0 | 0 | The study investigates lovastatin and lipoprotein metabolism, not shark_liver_oil pharmacokinetics. |
| PGx | Gómez_2019 | not_relevant | 0 | 0 | The paper investigates immune modulation and safety of a supplement containing shark liver oil, not pharmacokinetic or pharmacodynamic parameters of the oil itself, nor pharmacogenomic effects on such parameters. |
| popPK | Hallikainen_2006 | irrelevant | 0 | 0 | The study investigates squalene and sterol metabolism as surrogate markers for cholesterol, not shark liver oil or any specific pharmaceutical drug. |
| popPK | Hartley_2012 | irrelevant | 0 | 0 | The paper investigates immunological responses and Salmonella clearance in chickens, not the pharmacokinetics of shark liver oil. |
| popPK | Hege_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis and immunogenicity of vaccine adjuvants, mentioning squalene (from shark liver) only as a benchmark comparator, and provides no pharmacokinetic parameters for shark_liver_oil. |
| popPK | Hermsteiner_2001 | irrelevant | 0 | 0 | The study investigates the effect of pregnancy on vascular reactivity to vasoconstrictors in rats and does not involve shark_liver_oil or pharmacokinetic parameters. |
| popPK | Hillaireau_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of squalenoylated prodrugs of nucleoside reverse transcriptase inhibitors (ddC-sq, ddI-sq), not shark_liver_oil. |
| popPK | Khurana_2018 | irrelevant | 0 | 0 | The study investigates terbinafine (an antifungal) in human patients with tinea corporis, not shark liver oil. |
| popPK | Kubo_1975 | irrelevant | 0 | 0 | The paper discusses the mydriatic effects of phenylephrine, not the pharmacokinetics of shark_liver_oil. |
| popPK | Leyden_1998 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of terbinafine and itraconazole, not shark liver oil. |
| popPK | Lilly_2007 | irrelevant | 0 | 0 | The paper is a review of LDL-cholesterol lowering therapies and does not contain pharmacokinetic data for shark_liver_oil. |
| popPK | Liu_2008 | irrelevant | 0 | 0 | The paper studies the structure of a bacterial enzyme and inhibitors of Staphylococcus aureus virulence, not the pharmacokinetics of shark_liver_oil. |
| popPK | Martinsson_1986 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and analysis of phenylephrine, not shark liver oil. |
| popPK | Meyerowitz_2022 | irrelevant | 0 | 0 | The paper describes the structural biology and mechanism of action of the oxytocin receptor, not the pharmacokinetics of shark liver oil. |
| popPK | Milligan_2023 | irrelevant | 0 | 0 | The paper is a SARS-CoV-2 vaccine study in rhesus macaques and contains no pharmacokinetic data for shark liver oil. |
| popPK | Mukherjee_2020 | irrelevant | 0 | 0 | The study focuses on the efficacy of imipramine in treating leishmaniasis and does not report pharmacokinetic parameters for shark liver oil. |
| popPK | Ohkuma_1983 | irrelevant | 0 | 0 | The study is an immunological efficacy trial in mice assessing antitumor and immune response effects, with no pharmacokinetic parameters or modeling reported. |
| popPK | Okazaki_2006 | irrelevant | 0 | 0 | The study focuses on cholesterol biosynthesis and hypercholesterolemia in mice and does not investigate shark liver oil pharmacokinetics. |
| popPK | Oldfield_2010 | irrelevant | 0 | 0 | The paper is a review of isoprenoid biosynthesis drug targets and does not contain any pharmacokinetic data for shark liver oil. |
| popPK | Pandey_2019 | irrelevant | 0 | 0 | The study concerns acne treatment with isotretinoin and antihistamine, not pharmacokinetics of shark_liver_oil. |
| popPK | Rajaratnam_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of squalene, retinyl palmitate, and apolipoprotein B-48 following a dietary challenge, not shark liver oil as the subject drug. |
| popPK | Relas_2000 | irrelevant | 0 | 0 | The study investigates lipid metabolism using vitamin A and squalene as markers, not shark liver oil pharmacokinetics. |
| popPK | Relas_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of squalene and plant sterols, not shark liver oil. |
| popPK | Riksen_2003 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study of vascular reactivity in rat mesenteric arteries and does not involve shark_liver_oil or its pharmacokinetics. |
| popPK | Sachdev_2026 | irrelevant | 0 | 0 | The paper studies hepatic lipid metabolism and MASLD mechanisms in MARCHF6-deficient models, with no pharmacokinetic assessment of shark liver oil. |
| popPK | Saleh_2000 | irrelevant | 0 | 0 | The study focuses on the cardiovascular effects of 17beta-estradiol in rats and does not involve shark_liver_oil. |
| popPK | Segal_2015 | irrelevant | 0 | 0 | The paper studies the biodistribution of influenza vaccine components (AS03 adjuvant) and does not report pharmacokinetic parameters for shark_liver_oil. |
| popPK | Sharma_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetics for BMS-188494/BMS-187745, not shark liver oil. |
| popPK | Shrestha_2025 | irrelevant | 0 | 0 | The paper is a computational in-silico study on Oxalis phytocompounds targeting MAO-B and does not involve shark liver oil or report quantitative population pharmacokinetic parameters. |
| popPK | Tegenge_2019 | irrelevant | 0 | 0 | The study investigates squalene-containing vaccine adjuvants (AS03 and AddaVax) in mice, not shark liver oil. |
| popPK | Thaker_2013 | irrelevant | 0 | 0 | The paper compares topical antifungal agents for tinea infections and does not involve shark liver oil or any pharmacokinetic modeling. |
| popPK | Tucci_2018 | irrelevant | 0 | 0 | The study investigates squalenoylated gemcitabine nanoparticles and does not report pharmacokinetic parameters for the drug shark_liver_oil. |
| popPK | Vicente_2014 | irrelevant | 0 | 0 | The study investigates the biodistribution of polysaccharide-based nanocapsules, not the pharmacokinetics of shark_liver_oil. |
| popPK | Wadanambi_2021 | irrelevant | 0 | 0 | The paper is a computational study on phytochemicals for leishmaniasis and contains no data for shark_liver_oil. |
| popPK | Wan_2023 | irrelevant | 0 | 0 | The paper is an immunological study of an HSV-2 vaccine in mice and contains no pharmacokinetic data or parameters for shark liver oil. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on Exatecan and IR808 delivery for breast cancer therapy and does not mention shark_liver_oil. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin and exatecan in a nanoparticle formulation, not shark_liver_oil. |
| popPK | Yamanishi_1985 | irrelevant | 0 | 0 | The study investigates sterol and bile acid metabolism in response to prednisolone treatment and does not report pharmacokinetic parameters for shark liver oil. |
| popPK | Zembowicz_1990 | irrelevant | 0 | 0 | The paper reports pharmacodynamic data for NO-donors (nitrates and molsidomine metabolites), not pharmacokinetic parameters for shark_liver_oil. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates the vasorelaxant effects of curcumin in rat arteries, which is a different drug and an in-vitro pharmacodynamic/mechanistic study, not a PK study of shark liver oil. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper studies the mechanism of action of the KDM4A inhibitor ML324 in bladder cancer and contains no pharmacokinetic data for shark_liver_oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bshark_liver_oil%5D&amp;body=Drug%3A%20shark_liver_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_shark_liver_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
