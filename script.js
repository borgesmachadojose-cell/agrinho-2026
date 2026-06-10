
import java.util.Scanner;

public class EcoFazenda {
    // Atributos da Fazenda
    private int dinheiro = 1000;
    private int alimento = 0;
    private int poluicao = 0;
    private int turno = 1;

    public void iniciarJogo() {
        Scanner scanner = new Scanner(System.in);
        System.out.println("🌱 Bem-vindo ao EcoFazenda (Versão Java) 🌱");

        while (poluicao < 100) {
            exibirStatus();
            System.out.println("Escolha sua ação:");
            System.out.println("1 - Plantio Tradicional (Custo: R$100 | +200kg Alimento | +25% Poluição)");
            System.out.println("2 - Agroecologia       (Custo: R$300 | +250kg Alimento | +5% Poluição)");
            System.out.println("3 - Reflorestar        (Custo: R$150 | -20% Poluição)");
            System.out.println("4 - Vender Alimentos   (Zera o estoque e gera R$2 por kg)");
            System.out.print("Opção: ");
            
            int opcao = scanner.nextInt();
            processarRodada(opcao);
        }

        System.out.println("\n⚠️ FIM DE JOGO! Sua fazenda atingiu 100% de poluição e foi interditada.");
        scanner.close();
    }

    private void exibirStatus() {
        System.out.println("\n------------------------------------");
        System.out.printf("📅 Turno: %d | 💰 Dinheiro: R$ %d | 🌾 Alimento: %d kg | ⚠️ Poluição: %d%%\n", 
                turno, dinheiro, alimento, poluicao);
        System.out.println("------------------------------------");
    }

    private void processarRodada(int opcao) {
        switch (opcao) {
            case 1:
                if (dinheiro >= 100) {
                    dinheiro -= 100;
                    alimento += 200;
                    poluicao += 25;
                    System.out.println(">> Você usou técnicas tradicionais com pesticidas.");
                    turno++;
                } else {
                    System.out.println(">> Dinheiro insuficiente!");
                }
                break;
            case 2:
                if (dinheiro >= 300) {
                    dinheiro -= 300;
                    alimento += 250;
                    poluicao += 5;
                    System.out.println(">> Você investiu em agricultura orgânica e sustentável!");
                    turno++;
                } else {
                    System.out.println(">> Dinheiro insuficiente!");
                }
                break;
            case 3:
                if (dinheiro >= 150) {
                    dinheiro -= 150;
                    poluicao = Math.max(0, poluicao - 20);
                    System.out.println(">> Você plantou árvores nativas, limpando o ar.");
                    turno++;
                } else {
                    System.out.println(">> Dinheiro insuficiente!");
                }
                break;
            case 4:
                if (alimento > 0) {
                    int ganho = alimento * 2;
                    dinheiro += ganho;
                    System.out.printf(">> Sucesso! Vendeu %d kg de alimento por R$ %d\n", alimento, ganho);
                    alimento = 0;
                    turno++;
                } else {
                    System.out.println(">> Você não tem alimentos para vender.");
                }
                break;
            default:
                System.out.println(">> Opção inválida!");
        }
    }

    public static void main(String[] args) {
        EcoFazenda jogo = new EcoFazenda();
        jogo.iniciarJogo();
    }
}