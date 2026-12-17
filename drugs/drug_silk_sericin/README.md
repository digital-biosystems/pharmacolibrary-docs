<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Silk sericin&quot;}]"></div>

# Silk sericin

- **generic name:** Silk sericin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15531](https://go.drugbank.com/drugs/DB15531) · **PubChem:** none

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
| 2026-12-14 18:54 | 17:03 | 0/0/0 | 0/0/0 | 0/0/0 | 558,013/11,309 | einfracz / qwen3.8-27b | 17 | 8/9 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 54 matched, 53 returned
- **screened:** 17  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Arjama_2018.pdf` | Arjama M et al., Sericin/RBA embedded gellan gum based s…, International journal of bi… (2018) | pd | 4 | [10.1016/j.ijbiomac.2018.09.146](https://doi.org/10.1016/j.ijbiomac.2018.09.146) | [30261261](https://www.ncbi.nlm.nih.gov/pubmed/30261261) | metadata signals extractable PD data (IC50) |
| `Sun_2017.pdf` | Sun H et al., High-Throughput and Rapid Screening of…, Journal of agricultural and… (2017) | pd | 4 | [10.1021/acs.jafc.7b04043](https://doi.org/10.1021/acs.jafc.7b04043) | [29086555](https://www.ncbi.nlm.nih.gov/pubmed/29086555) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 18:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adnan_2023 | irrelevant | 0 | 0 | The paper is a review of nanocarriers for skin cancer and does not report pharmacokinetic parameters for silk_sericin. |
| popPK | Ampawong_2017 | irrelevant | 0 | 0 | The study focuses on the mechanistic effects of sericin on mitochondrial architecture and lipid profiles in rats, with no pharmacokinetic parameters (CL, V, ka, etc.) reported. |
| PGx | Ampawong_2023 | not_relevant | 0 | 0 | The paper investigates the biological mechanism of sericin on ammonia detoxification and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Arjama_2018 | irrelevant | 0 | 0 | The study focuses on the in vitro drug delivery of Doxorubicin using sericin-based nanocomposites, not the pharmacokinetics of silk sericin itself. |
| popPK | Bahrehmand_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro characterization of a nanocarrier using sericin as a coating material, not the pharmacokinetics of silk_sericin as a drug. |
| popPK | Bahremand_2024 | irrelevant | 0 | 0 | The study focuses on the development and in vitro characterization of silk sericin nanocarriers for cisplatin delivery, not the pharmacokinetics of silk sericin itself. |
| popPK | Baker_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro anticancer activity of sericin-encapsulated gold nanoparticles, containing no pharmacokinetic data for silk sericin. |
| popPK | Bakr_2023 | irrelevant | 0 | 0 | The study focuses on the hepatoprotective and cytotoxic effects of silk sericin in vitro and in vivo, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Calvo-Chica_2026 | irrelevant | 0 | 0 | The study is an in-vitro investigation of sericin's effect on 3D tumor spheroid formation and metformin sensitivity, not a pharmacokinetic study of sericin. |
| popPK | Cui_2027 | irrelevant | 0 | 0 | The study focuses on resveratrol pharmacokinetics and efficacy in dry eye disease, using sericin only as a carrier material, and does not report PK parameters for silk_sericin. |
| popPK | Devi_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anticancer mechanism of sericin (cytotoxicity, apoptosis, cell cycle) and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Durbilmez_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant, enzyme inhibition, and sun protection factor (SPF) activities of silk proteins, containing no pharmacokinetic data. |
| popPK | El-Fakharany_2020 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and cytotoxic activities of bacterial sericin, not pharmacokinetic parameters. |
| popPK | El-Fakharany_2022 | irrelevant | 0 | 0 | The paper investigates the antiviral activity and molecular docking of bacterial silk proteins, not the pharmacokinetic disposition parameters (CL, V, etc.) of silk_sericin. |
| popPK | Erdoğmuş_2026 | irrelevant | 0 | 0 | The study focuses on the fabrication and in vitro anticancer activity of nisin-loaded nanofibers, not the pharmacokinetics of silk_sericin. |
| popPK | Fang_2017 | irrelevant | 0 | 0 | The study investigates the in-vitro enzyme inhibition kinetics of a sericin peptide fraction, not the pharmacokinetic disposition parameters (CL, V, etc.) of silk_sericin in a biological system. |
| popPK | Fernández-Serra_2024 | irrelevant | 0 | 0 | The paper focuses on silk fibroin as a drug delivery vehicle for other molecules (e.g., BDNF, ISQ201) and does not report pharmacokinetic parameters for silk sericin. |
| popPK | Freddi_2003 | irrelevant | 0 | 0 | The paper describes in-vitro enzymatic degumming of silk fabric, not the pharmacokinetics of silk sericin in a biological system. |
| popPK | Gangadaran_2026 | irrelevant | 0 | 0 | The paper is a review on hydrogel-loaded mesenchymal stem cell-derived extracellular vesicles for burn injury and does not report pharmacokinetic parameters for silk_sericin. |
| popPK | Gupta_2025 | irrelevant | 0 | 0 | The paper describes the use of silk as an adsorbent for removing methylene blue from wastewater, which is a materials science/environmental engineering study, not a pharmacokinetic study of silk_sericin as a drug. |
| popPK | He_2023 | irrelevant | 0 | 0 | The study investigates the wound healing and anti-inflammatory effects of sericin in mice, not its pharmacokinetic parameters. |
| popPK | Helmy_2024 | irrelevant | 0 | 0 | The paper is an in-vitro and in-silico study on the anticancer activity of sericin, reporting IC50 values and binding energies, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Huang_2016 | irrelevant | 0 | 0 | The paper describes the fabrication and in vitro characterization of sericin nanoparticles for drug delivery, not the pharmacokinetics of silk_sericin itself. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a materials science study on a sericin-based hydrogel for wound healing, containing no pharmacokinetic data or disposition parameters for silk_sericin. |
| popPK | Kaolaor_2024 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro release of Camellia oleifera oil nanoparticles, using silk sericin only as a hydrogel matrix component rather than as the subject drug for pharmacokinetic analysis. |
| popPK | Katsikari_2025 | irrelevant | 0 | 0 | The study is a wound healing assessment in mice using silkworm extracts and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for silk sericin. |
| popPK | Khandai_2015 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro release of losartan potassium using silk sericin as an excipient, not the pharmacokinetics of silk sericin itself. |
| popPK | Manosroi_2010 | irrelevant | 0 | 0 | The study investigates the antioxidant and tyrosinase inhibition properties of sericin in vitro, not its pharmacokinetics. |
| popPK | Nishida_2011 | irrelevant | 0 | 0 | The study investigates sericin as a drug delivery vehicle for fluorescein isothiocyanate-albumin (FA), not as the subject drug itself, and focuses on release kinetics rather than the pharmacokinetics of sericin. |
| popPK | Pal_2019 | irrelevant | 0 | 0 | The study focuses on the topical delivery and pharmacodynamic effects of levocetirizine using sericin as a formulation excipient, not the pharmacokinetics of silk_sericin itself. |
| popPK | Parashar_2020 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of a naringenin-loaded sericin gel for photoaging, not the pharmacokinetics of silk sericin itself. |
| popPK | Pham_2025 | irrelevant | 0 | 0 | The paper describes the adsorption of methylene blue dye by silk fibroin microparticles and does not report pharmacokinetic parameters for silk sericin. |
| popPK | Ratanabunyong_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on apoptosis and cytotoxicity (IC50) in cancer cell lines, not a pharmacokinetic study. |
| popPK | Rosena_2018 | irrelevant | 0 | 0 | The study is an in-vitro toxicology/protective effect study using silk sericin as a protective agent, not a pharmacokinetic study of silk sericin. |
| popPK | Salari_2023 | irrelevant | 0 | 0 | The study investigates the neuroprotective and anti-inflammatory effects of sericin in a Parkinson's disease model, reporting behavioral and molecular outcomes rather than pharmacokinetic parameters. |
| popPK | Salvi_2025 | irrelevant | 0 | 0 | The study focuses on in-vitro efficacy and in-vivo therapeutic outcomes (histopathology, biomarkers) rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for silk sericin. |
| popPK | Sangsawad_2025 | irrelevant | 0 | 0 | The paper describes the pilot-scale production, characterization, and in-vitro enzyme inhibition of sericin-derived peptides, but contains no pharmacokinetic data (CL, V, ka, etc.) for silk sericin. |
| popPK | Scrivano_2017 | irrelevant | 0 | 0 | The study focuses on the in vitro bioavailability and cytotoxicity of a sericin-sunitinib conjugate, not the pharmacokinetic parameters (CL, V, etc.) of silk sericin itself. |
| popPK | Shankar_2023 | irrelevant | 0 | 0 | The paper is an econometric study on environmental efficiency and greenhouse gas emissions in countries, containing no pharmacokinetic data for silk_sericin. |
| popPK | Sun_2017 | irrelevant | 0 | 0 | no_text gate: only 159 chars of text extracted (&lt; 400) |
| popPK | Suryawanshi_2020 | irrelevant | 0 | 0 | The paper is a review of sericin's therapeutic activities and mechanisms, containing no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for silk_sericin. |
| popPK | Tocharus_2024 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of sericin-derived oligopeptides on diabetes in rats, reporting biochemical and physiological outcomes rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The paper focuses on the isolation and bioactivities (antioxidant, enzyme inhibition) of non-sericin components and sericin, containing no pharmacokinetic parameters or disposition data. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study investigates the anticancer mechanisms of silk fibroin peptide (SFP) in vitro and in vivo, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for silk sericin or SFP. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant and enzymatic inhibition properties of flavonoids in silkworm cocoon extracts, containing no pharmacokinetic data for silk sericin. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes silk sericin as a material component of a probiotic delivery system for IBD therapy, not as a drug subject to pharmacokinetic analysis. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The study is an in-vitro investigation of sericin's biological activities (antioxidant, enzyme inhibition) and simulated digestion release, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Xie_2018 | irrelevant | 0 | 0 | The study investigates the in-vitro enzymatic inhibition kinetics of a sericin peptide on alpha-D-glucosidase, not the pharmacokinetic disposition parameters (CL, V, etc.) of silk sericin in a biological system. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying flavonoids in silkworm cocoons and does not report any pharmacokinetic parameters for silk sericin. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The study investigates the therapeutic and mechanistic effects of a silkworm cocoon extract on diabetes in mice, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for silk sericin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsilk_sericin%5D&amp;body=Drug%3A%20silk_sericin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_silk_sericin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
